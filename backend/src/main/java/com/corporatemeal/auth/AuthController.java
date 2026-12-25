package com.corporatemeal.auth;

import com.corporatemeal.auth.dto.ForgotPasswordRequest;
import com.corporatemeal.auth.dto.ForgotPasswordResponse;
import com.corporatemeal.auth.dto.LoginRequest;
import com.corporatemeal.auth.dto.ResetPasswordRequest;
import com.corporatemeal.auth.dto.SignupRequest;
import com.corporatemeal.auth.dto.TokenResponse;
import com.corporatemeal.common.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/auth/signup")
    public ApiResponse<TokenResponse> signup(@Valid @RequestBody SignupRequest req) {
        return ApiResponse.ok(authService.signup(req), "Account created");
    }

    @PostMapping("/auth/login")
    public ApiResponse<TokenResponse> login(@Valid @RequestBody LoginRequest req) {
        return ApiResponse.ok(authService.login(req), "Login successful");
    }

    @PostMapping("/auth/forgot-password")
    public ApiResponse<ForgotPasswordResponse> forgotPassword(@Valid @RequestBody ForgotPasswordRequest req) {
        ForgotPasswordResponse res = authService.forgotPassword(req.email());
        return ApiResponse.ok(res, res.message());
    }

    @PostMapping("/auth/reset-password")
    public ApiResponse<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest req) {
        authService.resetPassword(req.token(), req.newPassword());
        return ApiResponse.ok(null, "Password updated. You can now log in.");
    }

    @GetMapping("/health")
    public ApiResponse<Map<String, String>> health() {
        return ApiResponse.ok(Map.of(
                "status", "UP",
                "service", "corporate-meal-backend",
                "version", "0.1.0"
        ));
    }
}
