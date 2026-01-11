package com.bookstore.onlinebookstore.controller;

import com.bookstore.onlinebookstore.dto.LoginRequest;
import com.bookstore.onlinebookstore.dto.RegisterRequest;
import com.bookstore.onlinebookstore.service.AuthService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody RegisterRequest request) {
        authService.register(request);
        return Map.of(
            "status", "SUCCESS",
            "message", "Registration successful"
        );
    }

    @PostMapping("/login")
public Map<String, Object> login(@RequestBody LoginRequest request) {
    try {
        Map<String, String> result = authService.login(request);

        return Map.of(
            "status", "SUCCESS",
            "message", "Login successful",
            "token", result.get("token"),
            "role", result.get("role")
        );

    } catch (Exception e) {
        return Map.of(
            "status", "FAILURE",
            "message", "Invalid username or password"
        );
    }
}

}


