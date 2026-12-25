package com.corporatemeal.wishlist.dto;

import jakarta.validation.constraints.NotNull;

public record AddToWishlistRequest(
        @NotNull Long mealId
) {}
