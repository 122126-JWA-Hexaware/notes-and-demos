// This file is pure TS and is only used to outline the shape of the data I expect to be using frequently
// This will be used whenever I need a recipe or if I return recipe information from the API, I'll need
// this to enforce type safety

export interface Ingredient{
    id: number,
    name: string,
    unit: string,
    quantity: string
}

export interface Recipe {
    id: number,
    title: string,
    description: string,
    servings: number,
    favorite: boolean,
    createdAt: string,
    ingredients: Ingredient[]
}