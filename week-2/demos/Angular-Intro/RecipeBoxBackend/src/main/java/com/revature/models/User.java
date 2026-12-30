package com.revature.models;
// We have a simple Java Class (POJO) but we need it to be tracked in a Spring Data JPA table, so
// we add in our annotations to do that

import jakarta.persistence.*;

@Entity // Tell Spring to make a table of this
@Table(name="users") // Config info for table (User is a keyword in postgres so we need another name)
public class User {

    @Id // Primary Key
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto generates an identity value from DB
    private Long id;

    @Column(nullable = false, unique = true) // Column is used for column config, and providing constraints
    private String username;

    @Column(nullable = false)
    private String passwordHash; // We will hash this with BCrypt later

    public User() {
    }

    public User(String username, String passwordHash) {
        this.username = username;
        this.passwordHash = passwordHash;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }
}
