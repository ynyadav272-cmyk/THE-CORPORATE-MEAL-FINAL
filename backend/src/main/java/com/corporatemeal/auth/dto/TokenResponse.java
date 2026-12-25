package com.corporatemeal.auth.dto;

public record TokenResponse(
        String accessToken,
        String refreshToken,
        String tokenType,
        long expiresInSeconds,
        UserInfo user
) {
    public record UserInfo(Long id, String email, String fullName, String role) {}
}
