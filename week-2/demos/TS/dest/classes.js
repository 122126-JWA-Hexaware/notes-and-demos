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
// Inheritance
// A child class extends or inherits from a parent class
class Cat extends Animal {
    // Cats are an extension of Animal, it'll have all of the parent functionality and more in this class
    meow() {
        console.log("Meow");
    }
    // Polymorphism
    // This means "many forms", takes place through method overloading and overriding
    // Overriding is giving new functionality to a parent method
    move(feet) {
        console.log(`The cat ${this.name} moved a total of ${feet} feet. What a good cat!`);
    }
    // In TS you need a final method signature that provides the implementation for all of the methods as well
    // as encompassing all of the above signatures
    someMethod(a, b, c) {
        // Some implementation
    }
}
let ginny = new Cat("Ginny", "Orange Tabby Cat");
ginny.meow(); // Cat subclass
ginny.move(100); // Originally comes from Animal parent class
ginny.someMethod("a");
// Abstraction
// Creating an abstract class that cannot be instatiated
// Good for providing basic functionality that must be extended
class Car {
    // Concrete (regular) method
    alarm() {
        console.log("BEEP BEEP BEEP");
    }
}
// Implementing classes
class Jeep extends Car {
    drive() {
        console.log("Fuel Burns, Pistons turns and the jeep struggles to chug along");
    }
}
class Tesla extends Car {
    drive() {
        console.log("Drains electricity from the battery and the tesla moves forward!");
    }
}
// vehicle is of type Car using the Jeep Implementation currently
let vehicle = new Tesla();
vehicle.drive(); // Implementation provided by implementing class
vehicle.alarm(); // Concrete method from Car
