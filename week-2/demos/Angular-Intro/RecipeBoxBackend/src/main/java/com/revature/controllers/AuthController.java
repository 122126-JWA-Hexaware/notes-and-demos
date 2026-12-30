package com.revature.controllers;

// This class will be responsible for handling the Http Requests that come in and formatting the response
// of what goes out. Typically this would call a service class but for simplicity we're going to skip over that

import com.revature.models.LoginRequest;
import com.revature.models.LoginResponse;
import com.revature.models.User;
import com.revature.repos.UserRepository;
import com.revature.utility.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class AuthController {

    // We'll need access to our Jwt Service and our User Repository
    // Normally all of this work would happen in a UserService class but oh well

    private UserRepository users;
    private JwtService jwt;

    // Just used to encode the password the client sends to match DB
    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @Autowired
    public AuthController(UserRepository users, JwtService jwt){
        this.users = users;
        this.jwt = jwt;
        // Dependency Injection for our beans
    }

    // This creates a POST endpoint for /api/auth/login
    @PostMapping("/api/auth/login")
    public LoginResponse login(@RequestBody LoginRequest request){
        User user = users.findByUsername(request.getUsername()) // Finds by the username
                .filter(u -> request.getPassword() != null && // Validates password is not null
                        encoder.matches(request.getPassword(), u.getPasswordHash())) // If not null check to see if the hashes match
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED)); // If nothing is return (aka wrong creds) send a 401 back

        // Building the response
        LoginResponse response = new LoginResponse();
        response.setToken(jwt.createToken(user.getId()));
        response.setUsername(user.getUsername());

        return response;
    }
}
