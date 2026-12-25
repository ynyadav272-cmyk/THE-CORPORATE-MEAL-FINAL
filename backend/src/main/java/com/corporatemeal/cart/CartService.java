package com.corporatemeal.cart;

import com.corporatemeal.cart.dto.CartItemResponse;
import com.corporatemeal.cart.dto.CartResponse;
import com.corporatemeal.meal.Meal;
import com.corporatemeal.meal.MealRepository;
import com.corporatemeal.user.User;
import com.corporatemeal.user.UserRepository;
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
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final MealRepository mealRepository;
    private final UserRepository userRepository;

    @Transactional
    public CartResponse getCart(String email) {
        Long userId = resolveUserId(email);
        return buildResponse(cartItemRepository.findByUserId(userId));
    }

    @Transactional
    public CartResponse addItem(String email, Long mealId, int quantity) {
        Long userId = resolveUserId(email);
        Meal meal = mealRepository.findById(mealId)
                .orElseThrow(() -> new EntityNotFoundException("Meal " + mealId + " not found"));
        if (!Boolean.TRUE.equals(meal.getIsActive())) {
            throw new IllegalArgumentException("This item is no longer available");
        }

        CartItem item = cartItemRepository.findByUserIdAndMealId(userId, mealId)
                .orElseGet(() -> CartItem.builder().userId(userId).mealId(mealId).quantity(0).build());
        item.setQuantity(item.getQuantity() + quantity);
        cartItemRepository.save(item);

        return buildResponse(cartItemRepository.findByUserId(userId));
    }

    @Transactional
    public CartResponse updateQuantity(String email, Long mealId, int quantity) {
        Long userId = resolveUserId(email);
        CartItem item = cartItemRepository.findByUserIdAndMealId(userId, mealId)
                .orElseThrow(() -> new EntityNotFoundException("Item not in cart"));
        item.setQuantity(quantity);
        cartItemRepository.save(item);
        return buildResponse(cartItemRepository.findByUserId(userId));
    }

    @Transactional
    public CartResponse removeItem(String email, Long mealId) {
        Long userId = resolveUserId(email);
        cartItemRepository.deleteByUserIdAndMealId(userId, mealId);
        return buildResponse(cartItemRepository.findByUserId(userId));
    }

    @Transactional
    public CartResponse clearCart(String email) {
        Long userId = resolveUserId(email);
        cartItemRepository.deleteByUserId(userId);
        return buildResponse(List.of());
    }

    private CartResponse buildResponse(List<CartItem> items) {
        if (items.isEmpty()) {
            return new CartResponse(List.of(), 0, BigDecimal.ZERO);
        }
        Map<Long, Meal> meals = mealRepository.findAllById(
                items.stream().map(CartItem::getMealId).toList()
        ).stream().collect(Collectors.toMap(Meal::getId, m -> m));

        List<CartItemResponse> responses = items.stream()
                .map(item -> {
                    Meal meal = meals.get(item.getMealId());
                    if (meal == null) {
                        return null; // meal was deleted since being added to cart
                    }
                    BigDecimal lineTotal = meal.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
                    return new CartItemResponse(
                            meal.getId(), meal.getName(), meal.getImageUrl(), meal.getTier(), meal.getCategory(),
                            meal.getPrice(), item.getQuantity(), lineTotal, meal.getIsActive()
                    );
                })
                .filter(r -> r != null)
                .toList();

        BigDecimal subtotal = responses.stream().map(CartItemResponse::lineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        int itemCount = responses.stream().mapToInt(CartItemResponse::quantity).sum();

        return new CartResponse(responses, itemCount, subtotal);
    }

    private Long resolveUserId(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        return user.getId();
    }
}
