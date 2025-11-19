// Goal: understand when to let TypeScript infer types automatically
// ts knows js very well
// when ts will write types for you, you should let it do so or when you should write them yourself?

let count = 0; // inferred as number
const site : string = "example.com"; // inferred as string
const scores = [10,20,30]; // inferred as number[]

// over annotation isnt bad -> helps with readability
// but can be redundant and verbose

// function with inferred types
export function add(a : number,b: number) : number {
    return a + b;
}
console.log(add(2,7));    // error: Argument of type 'string' is not assignable to parameter of type 'number'.
// you should also annotate when the type is not obvious

let maybe : string | number | null;
maybe = Math.random() > 0.5 ? "hello" : 42;