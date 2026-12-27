package com.ripple.auth;

import com.ripple.common.ApiResponse;
import com.ripple.security.JwtService;
import com.ripple.user.UserEntity;
import com.ripple.user.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public record RegisterRequest(@NotBlank String fullName, @Email @NotBlank String email, @Size(min = 6) String password) {}
    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}
    public record AuthResponse(String token, UUID userId, String fullName, String email, boolean isGuest) {}
    public record CurrentUserResponse(
        UUID userId,
        String fullName,
        String email,
        String role,
        boolean isGuest
) {}
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email())) {
            throw new IllegalArgumentException("Email already registered");
        }
        UserEntity user = new UserEntity();
        user.setFullName(req.fullName());
        user.setEmail(req.email().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole("USER");
        user = userRepository.save(user);
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole());
        return ResponseEntity.ok(ApiResponse.ok("Account created",
                new AuthResponse(token, user.getId(), user.getFullName(), user.getEmail(), false)));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest req) {
        UserEntity user = userRepository.findByEmailIgnoreCase(req.email())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));
        if (user.getPasswordHash() == null || !passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid email or password");
        }
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole());
        return ResponseEntity.ok(ApiResponse.ok(new AuthResponse(token, user.getId(), user.getFullName(), user.getEmail(), false)));
    }

    @PostMapping("/guest")
    public ResponseEntity<ApiResponse<AuthResponse>> guest() {
        UserEntity guest = new UserEntity();
        String guestEmail = "guest-" + UUID.randomUUID().toString().substring(0, 8) + "@guest.ripple.local";
        guest.setEmail(guestEmail);
        guest.setFullName("Guest Explorer");
        guest.setRole("GUEST");
        guest.setGuest(true);
        guest = userRepository.save(guest);
        String token = jwtService.generateToken(guest.getId(), guest.getEmail(), guest.getRole());
        return ResponseEntity.ok(ApiResponse.ok("Guest session created",
                new AuthResponse(token, guest.getId(), guest.getFullName(), guest.getEmail(), true)));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Map<String, String>>> forgotPassword(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok(Map.of(
                "status", "Email delivery provider unconfigured in standalone mode",
                "email", body.getOrDefault("email", "")
        )));
    }
    @GetMapping("/me")
public ResponseEntity<ApiResponse<CurrentUserResponse>> me(Authentication authentication) {

    UUID userId = (UUID) authentication.getPrincipal();

    UserEntity user = userRepository.findById(userId)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

    if (!user.isActive()) {
        throw new IllegalArgumentException("Account is inactive");
    }

    CurrentUserResponse response = new CurrentUserResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole(),
            user.isGuest()
    );

    return ResponseEntity.ok(ApiResponse.ok(response));
}

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout() {
        return ResponseEntity.ok(ApiResponse.ok("Signed out. Please discard client token.", "OK"));
    }
}
