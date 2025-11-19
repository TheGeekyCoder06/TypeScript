"use strict";
// model the objects
const user1 = {
    id: "u1",
    name: "Alice",
    email: "alice@example.com",
    // age: 28, optional property not provided
    isAdmin: false,
    createdAt: new Date("2023-01-01")
};
const user2 = {
    id: "u2",
    name: "Bob",
    // email is absent
    age: 25,
    isAdmin: true,
    createdAt: new Date()
};
console.log(`User1: ${user1.name}, Email: ${user1.email}, Created At: ${user1.createdAt}`);
// user1.createdAt = new Date(); // Error: Cannot assign to 'createdAt' because it is a read-only property
// Function that takes a User object and returns a greeting message
function greetUser(user) {
    return `Hello, ${user.name}! Welcome back.`;
}
const u2 = {};
const u3 = { email: undefined };
// Valid calls
console.log(greetUser(user1)); // Hello, Alice! Welcome back.
console.log(greetUser(user2)); // Hello, Bob! Welcome back.
const c1 = { whatever: 1 };
const c2 = { likes: 10, views: 100, shares: 5 };
console.log(c1, c2);
