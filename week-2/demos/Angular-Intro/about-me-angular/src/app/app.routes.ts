import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Ttaal } from './ttaal/ttaal';

export const routes: Routes = [
    // Here we're going to add some routes in to dynamically render what is on the screen
    {path: '', component: Home, title: 'About Me'},
    // Render the router output on localhost:4200/ttaal
    {path: 'ttaal', component: Ttaal, title: 'TTAAL'}
];
