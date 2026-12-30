package com.revature.utility;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.sql.Date;
import java.time.Duration;
import java.time.Instant;

@Service // Tells Spring to make a bean of this class, can be used for DI later on
public class JwtService {

    // Variable holding our key value
    private final SecretKey key;

    // Constructor to grab key from our properties
    public JwtService(@Value("${jwt.secret}") String secret){
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        // Taking the key in from the properties file and setting here as a secret key
    }

    // Let's create a method for building a JWT
    public String createToken(Long userId){
        return Jwts.builder()
                .subject(String.valueOf(userId)) // Sets the subject value to our user id
                .expiration(Date.from(Instant.now().plus(Duration.ofHours(8)))) // Creates an expiration time 8 hours from now
                .signWith(key) // Sign with secret key for encryption
                .compact(); // Return this as a string
    }

    // Lets create a method for reading the User Id from the JWT
    public Long readUserId(String token){
        String subject = Jwts.parser().verifyWith(key).build() // Build a parser with our secret key
                .parseSignedClaims(token).getPayload().getSubject(); // Read token and extract subject which is our user Id

        return Long.valueOf(subject);
    }
}
