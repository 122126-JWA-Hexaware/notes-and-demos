package com.revature.models;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "recipes")
public class Recipe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String description;

    private int servings;

    private Instant createdAt;

    // Since a user owns a receipe, we need some sort of SQL relation for them
    // One user can have many recipes but one recipe only has 1 owner
    // Meaning it is 1:M for users to recipes or M:1 for recipes to users
    @ManyToOne(optional = false) // This means Many Recipes to ONE User object
    @JsonIgnore // Tells Spring to not turn this into a JSON when sending data
    private User owner;

    public Recipe() {
    }

    public Recipe(String title, String description, int servings, User owner) {
        this.title = title;
        this.description = description;
        this.servings = servings;
        this.owner = owner;
        this.createdAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getServings() {
        return servings;
    }

    public void setServings(int servings) {
        this.servings = servings;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public User getOwner() {
        return owner;
    }

    public void setOwner(User owner) {
        this.owner = owner;
    }
}
