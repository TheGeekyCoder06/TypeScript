// model the objects

type User = {
    id: string; // required
    name: string; // required
    email?: string; // email may be absent , if present it should be string
    age?: number; // age may be absent , if present it should be number
    isAdmin: boolean; // required
    readonly createdAt: Date; // readonly property
}

const user1: User = {
    id: "u1",
    name: "Alice",
    email: "alice@example.com",
    // age: 28, optional property not provided
    isAdmin: false,
    createdAt: new Date("2023-01-01")
};

const user2: User = {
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
function greetUser(user: User): string {
    return `Hello, ${user.name}! Welcome back.`;
}

type User2 = {email? : string }
type User3 = {email : string | undefined}

const u2 : User2 = {}
const u3 : User3 = {email: undefined}

// Valid calls
console.log(greetUser(user1)); // Hello, Alice! Welcome back.
console.log(greetUser(user2)); // Hello, Bob! Welcome back.

// Invalid call - missing required property 'name'
// const invalidUser: User = {
//     id: "u3",
//     isAdmin: false,
//     createdAt: new Date()
// };
// console.log(greetUser(invalidUser)); // Error at compile time

type Count = {[k: string] : number}
type Count1 = Record<"likes" | "views" | "shares", number>

const c1 : Count = {whatever: 1}
const c2 : Count1 = {likes: 10, views: 100, shares: 5}
console.log(c1, c2);