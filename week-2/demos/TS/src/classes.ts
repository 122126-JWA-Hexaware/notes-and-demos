/*

As mentioned previously, TS provides robust support for the OOP programming paradigm. It provides
support for Classes that JS does not have (JS has some but this builds on it immensely)

Recall:
4 Pillars of OOP:
Encapsulation
Polymorphism
Abstraction
Inheritance
*/

class Animal{
    // A Class is a blueprint for an object
    // We'll define different things like fields/attributes and methods/behaviors/functions

    // ENCAPSULATION
    // OOP pillar designed to protect our data. First step is to "hide" access to our variables by marking them
    // as private. TS has 3 access modifiers (public, private and protected). Next step is adding getters and setters
    // to control access

    // Instance Variables
    // Belong to each instance (so every animal object has their own value for them)
    readonly _name: string // This variable is effectively a "final" variable from java, set and forget
    private _species: string
    private _age: number

    // Static variables
    // This is a shared value across all objects of this class
    static staticVariable = 3

    // Constructor
    // A constructor constructs an object with the specified values
    constructor(name: string, species: string){
        this._name = name
        this._species = species
        this._age = 0
    }

    // Getters and Setters
    // We want to hide our values to prevent them from invalid updates elsewhere in our code
    // But we still need the functionality to update and access values elsewhere so we add getters 
    // and setters to limit this

    get age(){
        return this._age
    }

    // Setters allow us to control update logic
    set age(age: number){
        if (age < 0){
            this._age = 0
        } else {
            this._age = age
        }
        
    }

    get species(){
        return this._species
    }

    set species(species: string){
        this._species = species
    }

    get name(){
        return this._name
    }

    // Methods
    move(feet: number){
        console.log(`${this._name} moved a total of ${feet} feet`)
    }
}

// Let's create an object of this class type
let perry = new Animal("Perry", "Platypus")

// Check the values of our variables
// These call the getter functions implicitly
console.log(perry.name)
console.log(perry.species)
console.log(perry.age)


// Try using the setters really quick
perry.species = "Turtle" // Looks like variable assignment, actually calling setter
perry.age = -37

console.log(perry)

perry.move(10)

// Call and set static variables
console.log(Animal.staticVariable)

Animal.staticVariable = 4

console.log(Animal.staticVariable)

// TODO Finish out OOP Pillars and then we're good to go