console.log("Hello, World!");
function add(a, b) {
    return a + b;
}
console.log(add(5, 3));
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers);
const person = {
    name: "Bob",
    age: 30,
    greet() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
};
console.log(person.greet());
function fetchData(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (url) {
                resolve(`Data from ${url}`);
            } else {
                reject("Invalid URL");
            }
        }, 1000);
    });
}
fetchData("https://api.example.com/data")
    .then(data => console.log(data))
    .catch(error => console.error(error));
async function getData() {
    try {
        const data = await fetchData("https://api.example.com/data");
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}getData();