let username : string = "Harshith";
let age: number = 30;
let isAdmin: boolean = true;
const bigNumber: bigint = 9007199254741991n;
// const mixed = bigNumber + age; // BigInt and Number cannot be mixed directly

const TOKEN : unique symbol = Symbol("TOKEN123")

function yearsToDays(years: number): number {
    return years * 365;
}

console.log(`Days in ${age} years: ${yearsToDays(age)}`);
console.log(username.toUpperCase());

console.log(`Username: ${username}, Age: ${age}, Is Admin: ${isAdmin}`);
console.log(`Big Number: ${bigNumber}`);