// ------------- задание 5.1: Функции обратного вызова (Callback Functions) -------------

/*
Универсальный калькулятор: Создайте функцию calculate с тремя параметрами: a, b и operation.
operation — это callback-функция. Вызовите calculate с двумя разными колбэками:
один для сложения, другой для вычитания.
Пример вызова: calculate(10, 5, add); // Ожидаемый результат: 15
*/

function calculate(a, b, operation) {
    return operation(a, b);
}

add = (a, b) => a + b;

subtraction = (a, b) => a - b;

console.log(calculate(10,5, add));          // Output: 15
console.log(calculate(10,5, subtraction));  // Output: 5