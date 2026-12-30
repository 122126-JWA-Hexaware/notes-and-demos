import { Component, inject } from '@angular/core';
import { NewRecipe, Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe-service';
import { RecipeCard } from '../recipe-card/recipe-card';
import { RecipeForm } from '../recipe-form/recipe-form';

@Component({
  imports: [RecipeCard, RecipeForm],
  selector: 'app-recipe-list',
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {

  // To get our RecipeService inside of our component we will inject it using dependency injection
  private readonly recipeService = inject(RecipeService)
  // Angular will spin up and provide a RecipeService object for us to use
  readonly recipes = this.recipeService.recipes

  // We need to tell the recipeservice to load in the data. This needs to happen after the RecipeService has been injected
  // but before we really start rendering everything in the component
  // We are going to tap into the lifecycle of the component
  constructor(){
    this.recipeService.load()
  }

  // We need some function to help with removal, this will be called when a 'removed' event comes in
  remove(id: number): void{
    console.log("Received event to removed id " + id + ". Now to call the recipe service")
    this.recipeService.remove(id)
  }

  add(recipe: NewRecipe){
    // this will call the recipe service once it has the function to add a recipe
    this.recipeService.add(recipe)
  }
}
