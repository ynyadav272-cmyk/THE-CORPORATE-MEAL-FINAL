package com.corporatemeal.order;

import com.corporatemeal.common.ApiResponse;
import com.corporatemeal.order.dto.OrderResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/checkout")
    public ApiResponse<OrderResponse> checkout(@AuthenticationPrincipal UserDetails principal) {
        return ApiResponse.ok(orderService.checkout(principal.getUsername()), "Order placed");
    }

    @GetMapping
    public ApiResponse<List<OrderResponse>> listOrders(@AuthenticationPrincipal UserDetails principal) {
        return ApiResponse.ok(orderService.listOrders(principal.getUsername()));
    }

    @GetMapping("/{id}")
    public ApiResponse<OrderResponse> getOrder(
            @AuthenticationPrincipal UserDetails principal,
            @PathVariable Long id) {
        return ApiResponse.ok(orderService.getOrder(principal.getUsername(), id));
    }
}
