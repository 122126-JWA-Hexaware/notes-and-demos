import { Component, inject } from '@angular/core';
import { Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe-service';
import { RecipeCard } from '../recipe-card/recipe-card';

@Component({
  imports: [RecipeCard],
  selector: 'app-recipe-list',
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {

  // To get our RecipeService inside of our component we will inject it using dependency injection
  private readonly recipeService = inject(RecipeService)
  // Angular will spin up and provide a RecipeService object for us to use
  readonly recipes = this.recipeService.recipes

  // We need some function to help with removal, this will be called when a 'removed' event comes in
  remove(id: number): void{
    console.log("Received event to removed id " + id + ". Now to call the recipe service")
    this.recipeService.remove(id)
  }
}
