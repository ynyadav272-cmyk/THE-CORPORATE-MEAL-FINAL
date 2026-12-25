package com.corporatemeal.auth;

import com.corporatemeal.auth.dto.ForgotPasswordResponse;
import com.corporatemeal.auth.dto.LoginRequest;
import com.corporatemeal.auth.dto.SignupRequest;
import com.corporatemeal.auth.dto.TokenResponse;
import com.corporatemeal.user.Role;
import com.corporatemeal.user.User;
import com.corporatemeal.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.OffsetDateTime;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);
    private static final SecureRandom RANDOM = new SecureRandom();
    private static final int RESET_TOKEN_BYTES = 32;
    private static final long RESET_TOKEN_TTL_MINUTES = 30;

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final PasswordResetTokenRepository resetTokenRepository;

    @Value("${app.password-reset.expose-dev-link:true}")
    private boolean exposeDevLink;

    @Value("${app.password-reset.frontend-url:http://localhost:5173}")
    private String frontendBaseUrl;

    @Transactional
    public TokenResponse signup(SignupRequest req) {
        if (userRepository.existsByEmail(req.email())) {
            throw new IllegalArgumentException("Email already registered");
        }

        // The phone column is UNIQUE; blank strings must become NULL or every
        // signup after the first one without a phone number would collide.
        String phone = req.phone() == null || req.phone().isBlank() ? null : req.phone().trim();
        if (phone != null && userRepository.existsByPhone(phone)) {
            throw new IllegalArgumentException("Phone number already registered");
        }

        User user = User.builder()
                .email(req.email().toLowerCase().trim())
                .phone(phone)
                .fullName(req.fullName())
                .passwordHash(passwordEncoder.encode(req.password()))
                .role(Role.EMPLOYEE)
                .isActive(true)
                .emailVerified(false)
                .phoneVerified(false)
                .build();
        userRepository.save(user);
        return issueTokens(user);
    }

    public TokenResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.email().toLowerCase().trim())
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));

        if (!Boolean.TRUE.equals(user.getIsActive())) {
            throw new BadCredentialsException("Account inactive");
        }

        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }

        return issueTokens(user);
    }

    /**
     * Always returns a generic success message, regardless of whether the email
     * is registered — this avoids leaking which emails have accounts.
     */
    @Transactional
    public ForgotPasswordResponse forgotPassword(String email) {
        String generic = "If that email is registered, a password reset link has been sent.";

        Optional<User> maybeUser = userRepository.findByEmail(email.toLowerCase().trim());
        if (maybeUser.isEmpty()) {
            return new ForgotPasswordResponse(generic, null, null);
        }
        User user = maybeUser.get();

        // Invalidate any previous outstanding tokens for this user.
        resetTokenRepository.deleteByUserId(user.getId());

        String rawToken = generateRawToken();
        String tokenHash = sha256Hex(rawToken);

        resetTokenRepository.save(PasswordResetToken.builder()
                .userId(user.getId())
                .tokenHash(tokenHash)
                .expiresAt(OffsetDateTime.now().plusMinutes(RESET_TOKEN_TTL_MINUTES))
                .used(false)
                .build());

        String resetUrl = frontendBaseUrl + "/reset-password?token=" + rawToken;

        // No email provider is wired up yet (see backend/.env.example — SendGrid is
        // a placeholder). Log the link so it's usable in local development, and
        // surface it in the API response when app.password-reset.expose-dev-link=true.
        log.info("Password reset requested for {} — reset link: {}", user.getEmail(), resetUrl);

        if (exposeDevLink) {
            return new ForgotPasswordResponse(generic, resetUrl, rawToken);
        }
        return new ForgotPasswordResponse(generic, null, null);
    }

    @Transactional
    public void resetPassword(String rawToken, String newPassword) {
        String tokenHash = sha256Hex(rawToken);
        PasswordResetToken resetToken = resetTokenRepository.findByTokenHash(tokenHash)
                .orElseThrow(() -> new IllegalArgumentException("Invalid or expired reset link"));

        if (Boolean.TRUE.equals(resetToken.getUsed())) {
            throw new IllegalArgumentException("This reset link has already been used");
        }
        if (resetToken.getExpiresAt().isBefore(OffsetDateTime.now())) {
            throw new IllegalArgumentException("This reset link has expired. Please request a new one.");
        }

        User user = userRepository.findById(resetToken.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("Invalid or expired reset link"));

        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        resetToken.setUsed(true);
        resetTokenRepository.save(resetToken);
    }

    private TokenResponse issueTokens(User user) {
        String access = jwtService.generateAccessToken(user.getEmail(), user.getRole().name(), user.getId());
        String refresh = jwtService.generateRefreshToken(user.getEmail());
        return new TokenResponse(
                access,
                refresh,
                "Bearer",
                jwtService.getAccessExpirySeconds(),
                new TokenResponse.UserInfo(user.getId(), user.getEmail(), user.getFullName(), user.getRole().name())
        );
    }

    private static String generateRawToken() {
        byte[] bytes = new byte[RESET_TOKEN_BYTES];
        RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private static String sha256Hex(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(value.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 not available", e);
        }
    }
}
