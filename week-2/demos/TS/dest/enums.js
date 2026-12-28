"use strict";
/*
Enums are just like Enums in Java. They're just an enumerated list of constants

They're usually used when you have a series of values you need to access over and over again

*/
Object.defineProperty(exports, "__esModule", { value: true });
// Number Enums
var Roles;
(function (Roles) {
    // This may not look like it, but this is a numeric enum. Every constant is associated with a value, starting
    // at 0 by default
    Roles[Roles["Customer"] = 0] = "Customer";
    Roles[Roles["Teller"] = 1] = "Teller";
    Roles[Roles["Admin"] = 2] = "Admin"; // 2
})(Roles || (Roles = {}));
function printRoles(role) {
    console.log(role);
}
// Test our function
printRoles(Roles.Customer);
printRoles(Roles.Admin);
// Why 0 and 2? This is a NUMERIC ENUM
// When might we want to use this?
var StatusCodes;
(function (StatusCodes) {
    StatusCodes[StatusCodes["OK"] = 200] = "OK";
    StatusCodes[StatusCodes["CREATED"] = 201] = "CREATED";
    StatusCodes[StatusCodes["BAD_REQUEST"] = 400] = "BAD_REQUEST";
    StatusCodes[StatusCodes["UNAUTHORIZED"] = 401] = "UNAUTHORIZED";
    StatusCodes[StatusCodes["PAYMENT_REQUIRED"] = 402] = "PAYMENT_REQUIRED";
    StatusCodes[StatusCodes["FORBIDDEN"] = 403] = "FORBIDDEN";
    StatusCodes[StatusCodes["NOT_FOUND"] = 404] = "NOT_FOUND"; // 404
})(StatusCodes || (StatusCodes = {}));
function isErrorStatusCode(code) {
    if (code >= 400) {
        return true;
    }
    return false;
}
console.log(`Is this an error code? ${isErrorStatusCode(StatusCodes.FORBIDDEN)}`);
// String Enums
// A little different, I would argue less useful
var Directions;
(function (Directions) {
    Directions["NORTH"] = "UP";
    Directions["EAST"] = "RIGHT";
    Directions["WEST"] = "LEFT";
    Directions["SOUTH"] = "DOWN";
})(Directions || (Directions = {}));
