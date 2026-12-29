import { Component } from '@angular/core';
import { Fact } from '../fact/fact';

@Component({
  imports: [Fact],
  selector: 'app-ttaal',
  styleUrl: './ttaal.css',
  templateUrl: './ttaal.html',
})
export class Ttaal {
  facts = [
    {label: '1st', text: "I've competed for the US national team for karate in multiple international tournaments", isTrue: true},
    {label: '2nd', text: "I drink 2 cups of coffee every morning before training starts", isTrue: false},
    {label: '3rd', text: "I saw Avengers Doomsday and did not like it", isTrue: true},
  ]
}
