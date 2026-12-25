package com.corporatemeal.cart;

import com.corporatemeal.cart.dto.AddToCartRequest;
import com.corporatemeal.cart.dto.CartResponse;
import com.corporatemeal.cart.dto.UpdateCartItemRequest;
import com.corporatemeal.common.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ApiResponse<CartResponse> getCart(@AuthenticationPrincipal UserDetails principal) {
        return ApiResponse.ok(cartService.getCart(principal.getUsername()));
    }

    @PostMapping
    public ApiResponse<CartResponse> addItem(
            @AuthenticationPrincipal UserDetails principal,
            @Valid @RequestBody AddToCartRequest req) {
        return ApiResponse.ok(
                cartService.addItem(principal.getUsername(), req.mealId(), req.quantity()),
                "Added to cart"
        );
    }

    @PatchMapping("/{mealId}")
    public ApiResponse<CartResponse> updateQuantity(
            @AuthenticationPrincipal UserDetails principal,
            @PathVariable Long mealId,
            @Valid @RequestBody UpdateCartItemRequest req) {
        return ApiResponse.ok(cartService.updateQuantity(principal.getUsername(), mealId, req.quantity()));
    }

    @DeleteMapping("/{mealId}")
    public ApiResponse<CartResponse> removeItem(
            @AuthenticationPrincipal UserDetails principal,
            @PathVariable Long mealId) {
        return ApiResponse.ok(cartService.removeItem(principal.getUsername(), mealId), "Removed from cart");
    }

    @DeleteMapping
    public ApiResponse<CartResponse> clearCart(@AuthenticationPrincipal UserDetails principal) {
        return ApiResponse.ok(cartService.clearCart(principal.getUsername()), "Cart cleared");
    }
}
