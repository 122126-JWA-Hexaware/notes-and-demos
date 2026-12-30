import { inject, Service, signal } from '@angular/core';
import { NewRecipe, Recipe } from '../models/recipe';
import { HttpClient } from '@angular/common/http';

@Service()
export class RecipeService {

    private http = inject(HttpClient)
    private readonly url = 'http://localhost:8080/api/recipes'


    // Services are classes that are used for shared operations or business logic across components
    // Things like HTTP calls are typical done in services and leveraged from there to create a single place
    // for your calls instead of spread out everywhere

    // Today this will hold our recipe data and it will control all updates to that data, tomorrow that responsibility
    // will be passed to a backend.

    // We'll create a signal variable to hold our initial list

    // Readonly here prevents an assignment to a new signal, it does not prevent updates
    // AKA we can write to this signal but not completely reassign it
    private readonly _recipes = signal<Recipe[]>([
      // This is now a blank list that will get populated with data from the backend
    // {
    //   id: 101,
    //   title: 'Grilled Salmon',
    //   description: 'Nice filet of grilled salmon',
    //   servings: 1,
    //   createdAt: '2026-12-29T11:55:00Z',
    // },
    // {
    //   id: 102,
    //   title: 'Butter Toast',
    //   description: 'The ol classic bread and butter',
    //   servings: 2,
    //   createdAt: '2026-12-29T11:57:00Z',
    // }
  ]);

    // This is what will be shared with the individual components as a readonly option.
    // asReadOnly() will prevent any updates to this
    readonly recipes = this._recipes.asReadonly()

    // CRUD METHODS BELOW


    load(): void {
      // This method will populate our _reciprs with a new list of data received from the backend
      // Because the token is sent, a user will only ever receive their own recipes
      this._recipes.set([])

      // Sends an HttpRequest to backend, subscribes to the resulting Observable and when a response comes in
      // sets it in the signal variable which angular detects and rerenders the page
      this.http.get<Recipe[]>(this.url).subscribe((list) => this._recipes.set(list))
    }

    add(recipe: NewRecipe) {
      // This calls the backend, saves the record and updates the signal holds the recipes
      this.http.post<Recipe>(this.url, recipe).subscribe((saved) => {
        this._recipes.update((list) => [...list, saved])
      })
    }


    // TODO Fix this to actuall call backend
    remove(id: number): void {
        // Why not just update the list? Why call .update? Signals of arrays need .update to guarantee angular sees the
        // change
        // Loop over the list of value, if the id matches, filter out, otherwise pass through and return the list
        this._recipes.update((list) => list.filter((r) => r.id !== id))
    }
}
