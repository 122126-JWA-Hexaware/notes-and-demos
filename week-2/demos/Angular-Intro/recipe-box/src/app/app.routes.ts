import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { RecipeList } from './components/recipe-list/recipe-list';

export const routes: Routes = [
    // /login
    {path: "login", component: Login},
    // /recipes -> need to be logged in (will investigate later)
    {path: "recipes", component: RecipeList},

    // fallback path in case nothing matches above
    // fallback reroutes to recipes
    {path: "**", redirectTo: "recipes"}
];
