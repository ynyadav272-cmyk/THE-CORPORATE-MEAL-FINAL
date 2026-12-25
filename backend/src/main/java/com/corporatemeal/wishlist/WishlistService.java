package com.corporatemeal.wishlist;

import com.corporatemeal.cart.CartItem;
import com.corporatemeal.cart.CartItemRepository;
import com.corporatemeal.meal.Meal;
import com.corporatemeal.meal.MealRepository;
import com.corporatemeal.user.User;
import com.corporatemeal.user.UserRepository;
import com.corporatemeal.wishlist.dto.WishlistItemResponse;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistItemRepository wishlistItemRepository;
    private final CartItemRepository cartItemRepository;
    private final MealRepository mealRepository;
    private final UserRepository userRepository;

    @Transactional
    public List<WishlistItemResponse> getWishlist(String email) {
        Long userId = resolveUserId(email);
        List<WishlistItem> items = wishlistItemRepository.findByUserId(userId);
        if (items.isEmpty()) {
            return List.of();
        }
        Map<Long, Meal> meals = mealRepository.findAllById(
                items.stream().map(WishlistItem::getMealId).toList()
        ).stream().collect(Collectors.toMap(Meal::getId, m -> m));

        return items.stream()
                .map(item -> meals.get(item.getMealId()))
                .filter(m -> m != null)
                .map(m -> new WishlistItemResponse(
                        m.getId(), m.getName(), m.getDescription(), m.getImageUrl(), m.getTier(),
                        m.getCategory(), m.getDietType(), m.getPrice(), m.getProteinG(), m.getIsActive()
                ))
                .toList();
    }

    @Transactional
    public void addItem(String email, Long mealId) {
        Long userId = resolveUserId(email);
        if (!mealRepository.existsById(mealId)) {
            throw new EntityNotFoundException("Meal " + mealId + " not found");
        }
        if (wishlistItemRepository.existsByUserIdAndMealId(userId, mealId)) {
            return; // already wishlisted — idempotent
        }
        wishlistItemRepository.save(WishlistItem.builder().userId(userId).mealId(mealId).build());
    }

    @Transactional
    public void removeItem(String email, Long mealId) {
        Long userId = resolveUserId(email);
        wishlistItemRepository.deleteByUserIdAndMealId(userId, mealId);
    }

    @Transactional
    public void moveToCart(String email, Long mealId) {
        Long userId = resolveUserId(email);
        if (!mealRepository.existsById(mealId)) {
            throw new EntityNotFoundException("Meal " + mealId + " not found");
        }

        CartItem cartItem = cartItemRepository.findByUserIdAndMealId(userId, mealId)
                .orElseGet(() -> CartItem.builder().userId(userId).mealId(mealId).quantity(0).build());
        cartItem.setQuantity(cartItem.getQuantity() + 1);
        cartItemRepository.save(cartItem);

        wishlistItemRepository.deleteByUserIdAndMealId(userId, mealId);
    }

    private Long resolveUserId(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));
        return user.getId();
    }
}
