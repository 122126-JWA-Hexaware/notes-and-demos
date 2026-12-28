/* NodeJS is a runtime environment for JS outside of the browser. Allows for various different functionalities
but mainly allows us to use JS as a backend language as opposed to just a frontend one. Also gives us access
to NPM (node package manager) */

let x = 5
console.log(x)
x = "Some String"
console.log(x)
x = false
console.log(x)

// We should be able to run this with node .\JS\node_intro.js

// Implicit Type Casting/Coercion happens in JS. TS aims to reduce some of this
console.log(true + true + true)