import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-fact',
  styleUrl: './fact.css',
  templateUrl: './fact.html',
})
export class Fact {
  // Every time this component gets rendered it will need some information inputted into it to render correctly
  label = input.required<string>()
  text = input.required<string>()
  isTrue = input.required<boolean>()
}
