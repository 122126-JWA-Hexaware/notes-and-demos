package com.revature.controllers;

import com.revature.models.NewRecipe;
import com.revature.models.Recipe;
import com.revature.models.User;
import com.revature.repos.RecipeRepository;
import com.revature.repos.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

// This class will house all of the http handling for our recipes

@RestController
@RequestMapping("/api/recipes") // Every method here is prefixed with /api/recipes in the url
public class RecipeController {

    private final RecipeRepository recipes;

    private final UserRepository users;

    @Autowired
    public RecipeController(RecipeRepository recipes, UserRepository users) {
        this.recipes = recipes;
        this.users = users;
    }

    // Get
    @GetMapping
    public List<Recipe> getRecipesByUserId(@RequestAttribute("userId") Long userId){
        return recipes.findByOwnerId(userId);
    }

    // Post
    // Post will be used to create a new recipe
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED) // Returns a 201 for successful creation
    public Recipe createNewRecipe(@RequestAttribute("userId") Long userId, @RequestBody NewRecipe body){
        // Let's first validate the request itself before trying to create a recipe

        if (body.getTitle() == null || body.getTitle().isBlank() || body.getServings() < 1){
            // We'll consider this a malformed request
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST); // 400 Bad request
        }

        // We need to get the owner's information from the user id to actually attribute the recipe to them
        User user = users.findById(userId).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED)); // We don't know who you are

        return recipes.save(new Recipe(body.getTitle(), body.getDescription(), body.getServings(), user));
    }

    // Delete
}
