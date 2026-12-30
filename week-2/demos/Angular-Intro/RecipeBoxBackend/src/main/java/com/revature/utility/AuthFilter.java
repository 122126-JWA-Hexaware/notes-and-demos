package com.revature.utility;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

// The purpose of this class is to run in front of my recipe endpoints and verify that the user has a valid token

@Component
public class AuthFilter extends OncePerRequestFilter {

    private final JwtService jwt;

    @Autowired
    public AuthFilter(JwtService jwt) {
        this.jwt = jwt;
    }


    // There's also another method we can override to control WHERE the filter gets applied
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        // This method will tell us if a request should be filtered or not
        return !request.getRequestURI().startsWith("/api/recipes") ||
                request.getMethod().equals("OPTIONS"); // This is used by a browser for CORS checks, does not have token
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        // This is the method that actually does the filtering

        // Strip the value from the Authorization Header
        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")){
            response.setStatus(401);
            return;
        }
        // Validate information inside the JWT
        Long userId;
        try{
            userId = jwt.readUserId(header.substring(7));
        } catch (JwtException | IllegalArgumentException e){
            response.setStatus(401);
            return;
        }

        // Set the User Id as a request attribute to be consumed by downstream controllers
        request.setAttribute("userId", userId);

        // Passes down to controllers downstream
        filterChain.doFilter(request, response);
    }
}
