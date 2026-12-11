// ------------- задание 3: Методы чисел (Number) -------------

/*
Дано число 123.456789.
Округлите его до 2 знаков после запятой.
Преобразуйте его в строку
*/

let number = 123.456789;

number = number.toFixed(2);

console.log("Number: " + number);

number.toString()
number = number.split(""); // вызываю split, чтобы показать, что вызывается метод String

console.log("Proof that number variable is string now: " + number);