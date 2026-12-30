import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { RecipeList } from './components/recipe-list/recipe-list';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    // /login
    {path: "login", component: Login},
    // /recipes -> need to be logged in to ACTIVATE this route (will investigate later)
    {path: "recipes", component: RecipeList, canActivate: [authGuard]},

    // fallback path in case nothing matches above
    // fallback reroutes to recipes
    {path: "**", redirectTo: "recipes"}
];
