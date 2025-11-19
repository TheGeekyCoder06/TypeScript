"use strict";
let username = "Harshith";
let age = 30;
let isAdmin = true;
const bigNumber = 9007199254741991n;
// const mixed = bigNumber + age; // BigInt and Number cannot be mixed directly
const TOKEN = Symbol("TOKEN123");
function yearsToDays(years) {
    return years * 365;
}
console.log(`Days in ${age} years: ${yearsToDays(age)}`);
console.log(username.toUpperCase());
console.log(`Username: ${username}, Age: ${age}, Is Admin: ${isAdmin}`);
console.log(`Big Number: ${bigNumber}`);
