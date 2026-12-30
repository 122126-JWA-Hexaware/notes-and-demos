package com.revature.repos;

import com.revature.models.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, Long> {
    // This gives us basic CRUD methods off the rip but lets add in one other
    List<Recipe> findByOwnerId(Long ownerId);
}
