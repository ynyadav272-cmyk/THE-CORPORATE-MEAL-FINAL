package com.corporatemeal.wishlist;

import com.corporatemeal.common.ApiResponse;
import com.corporatemeal.wishlist.dto.AddToWishlistRequest;
import com.corporatemeal.wishlist.dto.WishlistItemResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @GetMapping
    public ApiResponse<List<WishlistItemResponse>> getWishlist(@AuthenticationPrincipal UserDetails principal) {
        return ApiResponse.ok(wishlistService.getWishlist(principal.getUsername()));
    }

    @PostMapping
    public ApiResponse<Void> addItem(
            @AuthenticationPrincipal UserDetails principal,
            @Valid @RequestBody AddToWishlistRequest req) {
        wishlistService.addItem(principal.getUsername(), req.mealId());
        return ApiResponse.ok(null, "Added to wishlist");
    }

    @DeleteMapping("/{mealId}")
    public ApiResponse<Void> removeItem(
            @AuthenticationPrincipal UserDetails principal,
            @PathVariable Long mealId) {
        wishlistService.removeItem(principal.getUsername(), mealId);
        return ApiResponse.ok(null, "Removed from wishlist");
    }

    @PostMapping("/{mealId}/move-to-cart")
    public ApiResponse<Void> moveToCart(
            @AuthenticationPrincipal UserDetails principal,
            @PathVariable Long mealId) {
        wishlistService.moveToCart(principal.getUsername(), mealId);
        return ApiResponse.ok(null, "Moved to cart");
    }
}
