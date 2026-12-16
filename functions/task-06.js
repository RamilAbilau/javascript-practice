// ------------- задание 2.3: Функциональное выражение (Function Expression) -------------

/*
Преобразование строки в верхний регистр: Создайте выражение toUpperCase,
которое принимает строку и возвращает ее версию в верхнем регистре.
*/

const toUpperCase = function (string) {
    return string.toUpperCase();
}

console.log(toUpperCase("string in a upper case")); // Output: STRING IN A UPPER CASE