import { Service, signal } from '@angular/core';
import { Recipe } from '../models/recipe';

@Service()
export class RecipeService {
    // Services are classes that are used for shared operations or business logic across components
    // Things like HTTP calls are typical done in services and leveraged from there to create a single place
    // for your calls instead of spread out everywhere

    // Today this will hold our recipe data and it will control all updates to that data, tomorrow that responsibility
    // will be passed to a backend.

    // We'll create a signal variable to hold our initial list

    // Readonly here prevents an assignment to a new signal, it does not prevent updates
    // AKA we can write to this signal but not completely reassign it
    private readonly _recipes = signal<Recipe[]>([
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
    }]);

    // This is what will be shared with the individual components as a readonly option.
    // asReadOnly() will prevent any updates to this
    readonly recipes = this._recipes.asReadonly()

    // CRUD METHODS BELOW
    remove(id: number): void {
        // Why not just update the list? Why call .update? Signals of arrays need .update to guarantee angular sees the
        // change
        // Loop over the list of value, if the id matches, filter out, otherwise pass through and return the list
        this._recipes.update((list) => list.filter((r) => r.id !== id))
    }
}
