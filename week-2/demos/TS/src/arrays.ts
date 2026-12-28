/*
Arrays in TS

Arrays in TS behave very similar to how they behave in JS (orderexed/indexable, dynamic in length, allow
duplicates). The major difference is defining the specific data type of the array
*/

let numArray : number[] = [1,2,3,4,5]

// All of the same datatypes from before also work here
let stringOrBoolArray : (string | boolean)[] = ["String 1", "String 2", false, true]
let anyArray : any[] = [false, "String", 123, {}]

// Generics
// We're not getting into right now, but it's another way to define an array in TS
let genericArray : Array<string | boolean> = ["test", false]

// Tuples
/*
Tuples look very similar to arrays, the main difference is that you need to specify length and the data type at each
positgion here. Using an http response as an example, it breaks down into 3 parts: status code, series of headers,
response body */

let httpResponse : [number, string[], string]
// This creates a variable that holds EXACTLY 3 Elements of the datatypes listed
httpResponse = [201, ["Content-Type=application/json"], "{'username':'johndoe'}"]

httpResponse[0] = 200
console.log(httpResponse)