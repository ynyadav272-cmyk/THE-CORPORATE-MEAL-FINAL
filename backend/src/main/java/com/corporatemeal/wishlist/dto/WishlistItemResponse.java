package com.corporatemeal.wishlist.dto;

import java.math.BigDecimal;

public record WishlistItemResponse(
        Long mealId,
        String name,
        String description,
        String imageUrl,
        String tier,
        String category,
        String dietType,
        BigDecimal price,
        BigDecimal proteinG,
        Boolean isActive
) {}
