// ------------- задание 1.3: Объявление функции (Function Declaration) -------------

/*
Проверка на четность: Напишите функцию isEven, которая принимает одно
число и возвращает true, если оно четное, и false в противном случае.
*/

function isEven(number) {
    return number % 2 === 0;
}

console.log(isEven(4)); // Output: true
console.log(isEven(7)); // Output: false