"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    // Constructor
    // A constructor constructs an object with the specified values
    constructor(name, species) {
        this._name = name;
        this._species = species;
        this._age = 0;
    }
    // Getters and Setters
    // We want to hide our values to prevent them from invalid updates elsewhere in our code
    // But we still need the functionality to update and access values elsewhere so we add getters 
    // and setters to limit this
    get age() {
        return this._age;
    }
    // Setters allow us to control update logic
    set age(age) {
        if (age < 0) {
            this._age = 0;
        }
        else {
            this._age = age;
        }
    }
    get species() {
        return this._species;
    }
    set species(species) {
        this._species = species;
    }
    get name() {
        return this._name;
    }
    // Methods
    move(feet) {
        console.log(`${this._name} moved a total of ${feet} feet`);
    }
}
// Static variables
// This is a shared value across all objects of this class
Animal.staticVariable = 3;
// Let's create an object of this class type
let perry = new Animal("Perry", "Platypus");
// Check the values of our variables
// These call the getter functions implicitly
console.log(perry.name);
console.log(perry.species);
console.log(perry.age);
// Try using the setters really quick
perry.species = "Turtle"; // Looks like variable assignment, actually calling setter
perry.age = -37;
console.log(perry);
perry.move(10);
// Call and set static variables
console.log(Animal.staticVariable);
Animal.staticVariable = 4;
console.log(Animal.staticVariable);
