package com.corporatemeal.wishlist;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {
    List<WishlistItem> findByUserId(Long userId);
    Optional<WishlistItem> findByUserIdAndMealId(Long userId, Long mealId);
    boolean existsByUserIdAndMealId(Long userId, Long mealId);
    void deleteByUserIdAndMealId(Long userId, Long mealId);
}
