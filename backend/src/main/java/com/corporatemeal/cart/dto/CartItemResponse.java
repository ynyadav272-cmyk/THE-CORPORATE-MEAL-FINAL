package com.corporatemeal.cart.dto;

import java.math.BigDecimal;

public record CartItemResponse(
        Long mealId,
        String name,
        String imageUrl,
        String tier,
        String category,
        BigDecimal unitPrice,
        Integer quantity,
        BigDecimal lineTotal,
        Boolean isActive
) {}
