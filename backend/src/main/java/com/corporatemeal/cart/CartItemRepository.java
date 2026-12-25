package com.corporatemeal.cart;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserId(Long userId);
    Optional<CartItem> findByUserIdAndMealId(Long userId, Long mealId);
    void deleteByUserIdAndMealId(Long userId, Long mealId);
    void deleteByUserId(Long userId);
}
