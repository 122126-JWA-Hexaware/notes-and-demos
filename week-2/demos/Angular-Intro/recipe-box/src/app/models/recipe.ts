// This file is pure TS and is only used to outline the shape of the data I expect to be using frequently
// This will be used whenever I need a recipe or if I return recipe information from the API, I'll need
// this to enforce type safety

// export interface Ingredient{
//     id: number,
//     name: string,
//     unit: string,
//     quantity: string
// }

// Removing the Ingredient and favorite sections for simplicity
export interface Recipe {
    id: number,
    title: string,
    description: string,
    servings: number,
    createdAt: string,
}

// This will be used in a POST request to send the info required to build a new recipe object
export interface NewRecipe {
    title: string,
    description: string,
    servings: number
}

// Logging the response from the server whenever we log in with a username and password
export interface LoginResponse {
    token: string,
    username: string
}