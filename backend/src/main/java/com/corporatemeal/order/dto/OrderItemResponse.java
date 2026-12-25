package com.corporatemeal.order.dto;

import java.math.BigDecimal;

public record OrderItemResponse(
        Long mealId,
        String mealName,
        BigDecimal unitPrice,
        Integer quantity,
        BigDecimal lineTotal
) {}
