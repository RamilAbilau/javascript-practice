// ------------- задание 8: Массивы (создание и методы) -------------

/*
Создайте массив [1, 2, 3, 4, 5].
Добавьте элемент в конец и удалите первый элемент.
Найдите индекс числа 3.
*/

let numArray = [1, 2, 3, 4, 5];

numArray.push(6);

numArray.reverse();
numArray.pop();
numArray.reverse();

console.log(numArray); // [ 2, 3, 4, 5, 6 ]
console.log("Index of element with value 3: [" + numArray.indexOf(3) + "]"); // Index of element with value 3: [1]