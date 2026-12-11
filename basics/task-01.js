// ------------- задание 1: Типы данных в JS -------------

/*
Создайте переменные разных типов используя
различные виды переменных(var/let/const) (number, string,
boolean, null, undefined, object) и выведите их в консоль.
*/

let string = 'string';
const number = 67;
let boolean = true;
var undefined;
let nullVariable = null;

const person = {
    name: 'Ramil',
    surname: 'Abilau',
    age: 25,
};

person.nationality = "Belarussian";

console.log("string: " + string);
console.log("number: " + number);
console.log("boolean: " + boolean);
console.log("undefined: " + undefined);
console.log("nullVariable: " + nullVariable);

console.log("person name: " + person.name);
console.log("person surname: " + person.surname);
console.log("person age: " + person.age);
console.log("person nationality: " + person.nationality);