package com.corporatemeal.auth.dto;

/**
 * resetUrl/resetToken are only populated when app.password-reset.expose-dev-link=true
 * (default, since no email provider is wired up yet). In production with real email
 * delivery, set that flag to false so the link is only ever sent via email.
 */
public record ForgotPasswordResponse(
        String message,
        String resetUrl,
        String resetToken
) {}
