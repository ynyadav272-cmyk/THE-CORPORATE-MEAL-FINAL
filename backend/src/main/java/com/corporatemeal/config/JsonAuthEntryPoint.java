package com.corporatemeal.config;

import com.corporatemeal.common.ApiResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

/**
 * Without this, Spring Security's default entry point returns a bare 403 for
 * missing/invalid/expired tokens, which the frontend can't distinguish from a
 * real authorization failure. 401 means "not authenticated" — the client
 * should log in again; 403 is reserved for authenticated-but-not-permitted.
 */
@Component
@RequiredArgsConstructor
public class JsonAuthEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException)
            throws IOException {
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        ApiResponse<Void> body = ApiResponse.error("UNAUTHORIZED", "Your session has expired. Please log in again.");
        response.getWriter().write(objectMapper.writeValueAsString(body));
    }
}
