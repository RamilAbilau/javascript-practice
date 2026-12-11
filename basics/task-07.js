// ------------- задание 7: Логические операторы (&&, ||, !) -------------

/*
Проверьте, что число находится в диапазоне от 10 до 20.
Проверьте, что строка не пустая и ее длина больше 5.
*/

let number = 11;

if (number >= 10 && number <= 20) {
    console.log("Number in range 10..20 : " + number);
}

let string = "when...     ".trim();

if (string.length >= 5) {
    console.log("String not empty and length more than 5 : " + string);
}