package com.clinic.service;

import com.clinic.dto.LoginRequest;
import com.clinic.dto.LoginResponse;
import com.clinic.model.User;
import com.clinic.repository.UserRepository;
import com.clinic.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private UserDetailsService userDetailsService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public LoginResponse login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
        );
        
        UserDetails userDetails = userDetailsService.loadUserByUsername(loginRequest.getEmail());
        String token = jwtUtil.generateToken(userDetails);
        
        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return new LoginResponse(token, user.getId(), user.getName(), user.getEmail(), user.getRole().name());
    }
    
    public void createDefaultUsers() {
        if (!userRepository.existsByEmail("admin@clinic.com")) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@clinic.com");
            admin.setPassword(passwordEncoder.encode("password123"));
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
        }
        
        if (!userRepository.existsByEmail("receptionist@clinic.com")) {
            User receptionist = new User();
            receptionist.setName("Sarah Johnson");
            receptionist.setEmail("receptionist@clinic.com");
            receptionist.setPassword(passwordEncoder.encode("password123"));
            receptionist.setRole(User.Role.RECEPTIONIST);
            userRepository.save(receptionist);
        }
        
        if (!userRepository.existsByEmail("doctor@clinic.com")) {
            User doctor = new User();
            doctor.setName("Dr. Michael Chen");
            doctor.setEmail("doctor@clinic.com");
            doctor.setPassword(passwordEncoder.encode("password123"));
            doctor.setRole(User.Role.DOCTOR);
            userRepository.save(doctor);
        }
    }
}
