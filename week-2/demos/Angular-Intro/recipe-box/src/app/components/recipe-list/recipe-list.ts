import { Component } from '@angular/core';
import { Recipe } from '../../models/recipe';

@Component({
  imports: [],
  selector: 'app-recipe-list',
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {

  // We'll add in a quick sample list of recipes to try and render before lunch
  recipes: Recipe[] = [
    {
      id: 101,
      title: 'Grilled Salmon',
      description: 'Nice filet of grilled salmon',
      servings: 1,
      favorite: false,
      createdAt: '2026-12-29T11:55:00Z',
      ingredients: [
        {
          id: 1,
          name: 'Salmon Filet',
          unit: 'oz',
          quantity: '5.5'
        }
      ]
    },
    {
      id: 102,
      title: 'Butter Toast',
      description: 'The ol classic bread and butter',
      servings: 2,
      favorite: true,
      createdAt: '2026-12-29T11:57:00Z',
      ingredients: [
        {
          id: 2,
          name: 'Bread',
          unit: 'Slice',
          quantity: '2'
        },
        {
          id: 3,
          name: 'Butter',
          unit: 'Tbsp',
          quantity: '1'
        },
      ]
    }
  ]
}
