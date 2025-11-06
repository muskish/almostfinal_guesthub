package com.guesthub.controller;

import com.guesthub.dto.AuthDtos;
import com.guesthub.model.User;
import com.guesthub.model.LoginAudit;
import com.guesthub.model.RegistrationAudit;
import com.guesthub.repository.UserRepository;
import com.guesthub.repository.LoginAuditRepository;
import com.guesthub.repository.RegistrationAuditRepository;
import com.guesthub.security.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final LoginAuditRepository loginAuditRepository;
    private final RegistrationAuditRepository registrationAuditRepository;

    public AuthController(AuthenticationManager authManager, UserRepository userRepository,
                          PasswordEncoder passwordEncoder, JwtUtil jwtUtil,
                          LoginAuditRepository loginAuditRepository, RegistrationAuditRepository registrationAuditRepository) {
        this.authManager = authManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.loginAuditRepository = loginAuditRepository;
        this.registrationAuditRepository = registrationAuditRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthDtos.RegisterRequest req, HttpServletRequest request) {
        if (userRepository.existsByEmail(req.email)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email already registered"));
        }
        User u = new User();
        u.setEmail(req.email);
        u.setPassword(passwordEncoder.encode(req.password));
        u.setName(req.name);
        u.setRole(req.role.toLowerCase());
        String ip = clientIp(request);
        u.setRegisteredIp(ip);
        userRepository.save(u);
        RegistrationAudit ra = new RegistrationAudit();
        ra.setUserId(u.getId());
        ra.setEmail(u.getEmail());
        ra.setIp(ip);
        registrationAuditRepository.save(ra);
        String token = jwtUtil.generateToken(u.getEmail(), Map.of("role", u.getRole(), "name", u.getName()));
        return ResponseEntity.ok(new AuthDtos.AuthResponse(token, u.getId(), u.getEmail(), u.getName(), u.getRole()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthDtos.LoginRequest req, HttpServletRequest request) {
        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email, req.password));
        SecurityContextHolder.getContext().setAuthentication(auth);
        User u = userRepository.findByEmail(req.email).orElseThrow();
        // update last login details
        u.setLastLoginAt(java.time.Instant.now());
        String ip = clientIp(request);
        u.setLastLoginIp(ip);
        userRepository.save(u);
        // write audit record
        LoginAudit la = new LoginAudit();
        la.setUserId(u.getId());
        la.setEmail(u.getEmail());
        la.setIp(ip);
        la.setSuccess(true);
        loginAuditRepository.save(la);
        String token = jwtUtil.generateToken(u.getEmail(), Map.of("role", u.getRole(), "name", u.getName()));
        return ResponseEntity.ok(new AuthDtos.AuthResponse(token, u.getId(), u.getEmail(), u.getName(), u.getRole()));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User u = userRepository.findByEmail(email).orElseThrow();
        return ResponseEntity.ok(Map.of(
                "id", u.getId(),
                "email", u.getEmail(),
                "name", u.getName(),
                "role", u.getRole(),
                "lastLoginAt", u.getLastLoginAt()
        ));
    }

    private String clientIp(HttpServletRequest request) {
        String xff = request.getHeader("X-Forwarded-For");
        if (xff != null && !xff.isBlank()) {
            return xff.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}