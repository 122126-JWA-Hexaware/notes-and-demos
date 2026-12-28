/*
Enums are just like Enums in Java. They're just an enumerated list of constants

They're usually used when you have a series of values you need to access over and over again

*/

// Number Enums

enum Roles{
    // This may not look like it, but this is a numeric enum. Every constant is associated with a value, starting
    // at 0 by default
    Customer, // 0
    Teller, // 1
    Admin // 2
}

function printRoles(role: Roles){
    console.log(role)
}

// Test our function
printRoles(Roles.Customer)
printRoles(Roles.Admin)
// Why 0 and 2? This is a NUMERIC ENUM

// When might we want to use this?
enum StatusCodes {
    OK = 200,
    CREATED, // 201
    BAD_REQUEST = 400,
    UNAUTHORIZED, // 401
    PAYMENT_REQUIRED, // 402
    FORBIDDEN, // 403
    NOT_FOUND // 404
}

function isErrorStatusCode(code: StatusCodes){
    if (code >= 400){
        return true
    }

    return false
}

console.log(`Is this an error code? ${isErrorStatusCode(StatusCodes.FORBIDDEN)}`)

// String Enums
// A little different, I would argue less useful

enum Directions {
    NORTH = "UP",
    EAST = "RIGHT",
    WEST = "LEFT",
    SOUTH = "DOWN"
}