// ------------- задание 2: Методы строк (String) -------------

/*
Создайте строку "JavaScript Basics".
Выведите ее длину.
Переведите ее в верхний и нижний регистр.
Вырежьте слово "Basics" и замените его на "Fundamentals".
*/

let string = "JavaScript Basics";

console.log("String length: " + string.length);

string = string.toLowerCase();
console.log("String in lower case: " + string);

string = string.toUpperCase();
console.log("String in upper case: " + string);

string = string.replace(/Basics/i, "Fundamentals");

console.log(string);