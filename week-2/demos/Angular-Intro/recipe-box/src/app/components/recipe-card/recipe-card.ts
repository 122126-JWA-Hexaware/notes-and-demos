import { Component, input, output } from '@angular/core';
import { Recipe } from '../../models/recipe';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-recipe-card',
  styleUrl: './recipe-card.css',
  templateUrl: './recipe-card.html',
})
export class RecipeCard {

  // Recall to generate a dynamic component we need an input value to render the data
  recipe = input.required<Recipe>()

  // I will use the output variable below to emit a "removed" event to the parent component which will then consume it
  // and do some work
  removed = output<number>()

  // attemptToRemove():void {
  //   console.log("I want to delete recipe " + this.recipe().id)
  // }

}
