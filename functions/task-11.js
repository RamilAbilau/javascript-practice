// ------------- задание 4.2: Самовызывающаяся функция (IIFE - Immediately Invoked Function Expression) -------------

/*
Получение текущей даты: Создайте IIFE, которая получает текущую дату (new Date()) и выводит в консоль только год.
*/


(function (date) {
    console.log(date.getUTCFullYear());
})(new Date());

// Output: 2026