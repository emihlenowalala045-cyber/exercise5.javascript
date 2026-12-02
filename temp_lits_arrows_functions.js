// TODO: Create a multiline string using template literals
let message = `This is a multiline string
We are learning about template literals. 
That allows us to create strings that span multiple lines without using escape characters.`;
console.log(message);

// TODO: Create a function that uses template literals for HTML generation
function createHTML(name, course) {
    return `<h1>Welcome, ${name}!</h1> <p>You are studying ${course}.</p>`;
}
console.log(createHTML("Emihle", "Javascript"));

// TODO: Convert regular functions to arrow functions
function add(a, b) {
    return a + b;
}
const subtract = (a, b) => {
    return a - b;
};
console.log("Addition:", add(5, 3));
console.log("Subtraction:", subtract(5, 3));
// TODO: Use arrow functions with array methods
let numbers = [1, 2, 3, 4, 5];

let doubledNumbers = numbers.map(num => num * 2);
console.log("Doubled Numbers:", doubledNumbers);

let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

numbers.forEach(num => console.log("Number:", num));    