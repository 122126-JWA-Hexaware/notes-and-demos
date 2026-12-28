/*
Welcome to our very first Typescript file, notice the .ts extension instead of .js

Recall that TypeScript is a TYPED SUPERSET of JavaScript:
    - It can do everything JS can do and more
    - It supports strong and static typing for type safety (compile time safety)
    - Provides additional support for OOP programming paradigm
    - It was developed by Microsoft
*/

let sampleVariable : string = "Hello, World!"

// At this point the sample variable is ONLY a string so we cannot convert it to another type very easily
//sampleVariable = 6
//sampleVariable = true

sampleVariable = "Another String!"

console.log(sampleVariable)

/*
Datatypes in TS

boolean -> true/false
number -> any number whether positive, negative, or decimal
string -> collection of characters defined in "", '', ``
null -> intentional absence of a value
undefined -> a variable that has not been assigned a value for example

TS Specific Types:
Any
Unknown
Void
Enums
Tuples
Union Types
Arrays
Never
Type Aliases
Interfaces

*/

// TS supports both explicit and implicit type declaration
// Explicit is specifically naming the type

let x : number = 5
console.log(x)
// x = "string"

// Implicit type declaration (TS assumes the type from the variable)
let bool = true
console.log(bool)
// bool = 6

/*

Why do we care so much about type safety?

The main idea of typescript is to preserve JS functionality but add in type safety for working on long-term
projects with rotating teams. In an enterprise application you'll have long development windows and have a front
loaded type safety check helps speed up development later down the line. You don't need to remember exactly what
info or type a variable is, you get better intellisense, and new developers can come in and work on the project
with minimal issues. Also reduces the type coercion quirks that JS has
*/

// Any
// Any allows a variable to act exactly the same as a JS one
let y : any = true;

y = "String"

y = 6

// Unknown
// Unknown is similar to any but it's used when you don't know the type of the variable
let z : unknown = true

z = "String"

z = 17

/*
How are these different? Unknown has some additional checks to make sure you're not calling functions that may
not be defined
*/
// y.someFunction()
// z.someFunction()
// We'll need to cast z into a known type before trying to call someFunction on it


// Union Types
// This is used for a combination of different types, all explicitly mentioned

let boolOrString : boolean | string = true

// Reassign a String value as well
boolOrString = "String"

// Same protection against unauthorized types
// boolOrString = 5



// Void
// Special datatype that is for functions that do not return any values
function myFirstFunction(message : string): void{
    // Takes in a STRING message and returns void (aka no value)
    console.log(message)
}

myFirstFunction("Hello from inside a function!")


// Different Shapes of Data
// Imagine you have some function that takes in an object that is more complex than a simple primitive
// Function that sends an offer letter to a specific applicant

function sendOfferLetter(emailObject: {email:string, salary: number, position: string}): void {
    // This function might be used by a company to send an automated offer letter template to the specific user

    console.log(`Hello ${emailObject.email}, we'd like to offer you the position of ${emailObject.position} 
        with a starting salary of ${emailObject.salary}`)
}

// A couple of ways to call this but let's create an object for it
let sampleObject ={
    email: "bryan.serfozo@revature.com",
    position: "Application Analyst",
    salary: 50000
}

// To call the function let's pass the entire object to it
sendOfferLetter(sampleObject)

// Let's try to create an object with a different shape and pass it to the function
let wrongObject ={
    email: "ethan@revature.com",
    opportunity: "Revature Trainer",
    compensation: 70000
}

// sendOfferLetter(wrongObject)

/*
What happens if I need to reuse one of these "Shapes" of data over and over again
Introducing Type Aliases and Interfaces

Visually, these will look identical today, I think interfaces have slightly more extensibility so I'll typically
use that in the future, but for the purpose of today, these are almost the same

We use both to define the shape of the data
*/

// Type Alias
type EmailType = {
    email: string,
    position: string,
    salary: number
}

// We can leverage this to ensure we have the right values
let emailTypeAlias : EmailType = {
    email: "sample@example.com",
    position: "whatever",
    salary: 15
}

sendOfferLetter(emailTypeAlias)

function sendBetterOfferLetter(emailObject : EmailType): void {}

// Interfaces
interface Person {
    firstName: string,
    lastName: string,
    age ?: number, // This field is now OPTIONAL because of ?
    isMarried: boolean
}

let p1 : Person ={
    firstName: "John",
    lastName: "Smith",
    age: 37,
    isMarried: true
}

// For example, what if we don't need all of the values from Person?
// When I was a kid I was told it's rude to ask someone's age so let's remove it from being a required field

let p2: Person = {
    firstName: "Jane",
    lastName: "Doe",
    isMarried: false
}


// Never
// Never is an interesting type, it basically represents a value that can NEVER occur

function neverFunction() : never {
    // This function will never complete it will always throw some exception
    throw new DOMException();
}

let numberOrString : number | string = 1

if (typeof numberOrString === "number"){
    console.log("number")
} else if (typeof numberOrString === "string"){
    console.log("string")
} else{
    numberOrString
}

interface sample {
    a: string
}

interface sample2 extends sample, Person {
    test : string
}

let s2 :sample2 = {
    test: "",
    a: "",
    firstName: "",
    lastName: "",
    isMarried: false
}

class Sample3 implements sample, sample2{
    test!: string
    firstName!: string
    lastName!: string
    age?: number
    isMarried!: boolean
    a!: string
}