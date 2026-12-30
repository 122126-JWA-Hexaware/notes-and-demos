import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewRecipe } from '../../models/recipe';

@Component({
  imports: [FormsModule],
  selector: 'app-recipe-form',
  styleUrl: './recipe-form.css',
  templateUrl: './recipe-form.html',
})
export class RecipeForm {
  added = output<NewRecipe>()

  // Signals for all of our inputs
  title=signal('')
  description=signal('')
  servings=signal(1)

  submit(): void {
    // This will build a NewRecipe object and pass it up to the recipe list which calls the recipe service
    this.added.emit({
      title: this.title(),
      description: this.description(),
      servings: this.servings()
    })

    this.title.set('')
    this.description.set('')
    this.servings.set(1)
  }
}
