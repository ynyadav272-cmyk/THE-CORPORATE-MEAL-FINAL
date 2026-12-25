package com.corporatemeal.order;

import com.corporatemeal.cart.CartItem;
import com.corporatemeal.cart.CartItemRepository;
import com.corporatemeal.meal.Meal;
import com.corporatemeal.meal.MealRepository;
import com.corporatemeal.order.dto.OrderItemResponse;
import com.corporatemeal.order.dto.OrderResponse;
import com.corporatemeal.user.User;
import com.corporatemeal.user.UserRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final CartItemRepository cartItemRepository;
    private final MealRepository mealRepository;
    private final UserRepository userRepository;
    private final CartOrderRepository cartOrderRepository;
    private final CartOrderItemRepository cartOrderItemRepository;
    private final EntityManager entityManager;

    @Transactional
    public OrderResponse checkout(String email) {
        Long userId = resolveUserId(email);
        List<CartItem> cartItems = cartItemRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            throw new IllegalArgumentException("Your cart is empty");
        }

        Map<Long, Meal> meals = mealRepository.findAllById(
                cartItems.stream().map(CartItem::getMealId).toList()
        ).stream().collect(Collectors.toMap(Meal::getId, m -> m));

        for (CartItem item : cartItems) {
            Meal meal = meals.get(item.getMealId());
            if (meal == null || !Boolean.TRUE.equals(meal.getIsActive())) {
                throw new IllegalArgumentException("One of the items in your cart is no longer available. Please review your cart.");
            }
        }

        BigDecimal total = cartItems.stream()
                .map(item -> meals.get(item.getMealId()).getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        CartOrder order = cartOrderRepository.save(CartOrder.builder()
                .userId(userId)
                .status("PLACED")
                .totalAmount(total)
                .build());

        List<CartOrderItem> orderItems = cartItems.stream().map(item -> {
            Meal meal = meals.get(item.getMealId());
            BigDecimal lineTotal = meal.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            return CartOrderItem.builder()
                    .orderId(order.getId())
                    .mealId(meal.getId())
                    .mealName(meal.getName())
                    .unitPrice(meal.getPrice())
                    .quantity(item.getQuantity())
                    .lineTotal(lineTotal)
                    .build();
        }).toList();
        cartOrderItemRepository.saveAll(orderItems);

        cartItemRepository.deleteByUserId(userId);

        // createdAt is DB-generated (insertable = false); flush + refresh to
        // populate it before it's used to build the response below.
        entityManager.flush();
        entityManager.refresh(order);

        return toResponse(order, orderItems);
    }

    @Transactional
    public List<OrderResponse> listOrders(String email) {
        Long userId = resolveUserId(email);
        List<CartOrder> orders = cartOrderRepository.findByUserIdOrderByCreatedAtDesc(userId);
        if (orders.isEmpty()) {
            return List.of();
        }
        List<Long> orderIds = orders.stream().map(CartOrder::getId).toList();
        Map<Long, List<CartOrderItem>> itemsByOrder = cartOrderItemRepository.findByOrderIdIn(orderIds).stream()
                .collect(Collectors.groupingBy(CartOrderItem::getOrderId));

        return orders.stream()
                .map(o -> toResponse(o, itemsByOrder.getOrDefault(o.getId(), List.of())))
                .toList();
    }

    @Transactional
    public OrderResponse getOrder(String email, Long orderId) {
        Long userId = resolveUserId(email);
        CartOrder order = cartOrderRepository.findByIdAndUserId(orderId, userId)
                .orElseThrow(() -> new EntityNotFoundException("Order not found"));
        return toResponse(order, cartOrderItemRepository.findByOrderId(order.getId()));
    }

    private OrderResponse toResponse(CartOrder order, List<CartOrderItem> items) {
        List<OrderItemResponse> itemResponses = items.stream()
                .map(i -> new OrderItemResponse(i.getMealId(), i.getMealName(), i.getUnitPrice(), i.getQuantity(), i.getLineTotal()))
                .toList();
        return new OrderResponse(order.getId(), order.getStatus(), order.getTotalAmount(), order.getCreatedAt(), itemResponses);
    }

    private Long resolveUserId(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        return user.getId();
    }
}
