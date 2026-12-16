// ------------- задание 3.2: Стрелочные функции (Arrow Functions) -------------

/*
Фильтрация массива: Напишите стрелочную функцию getPositiveNumbers,
которая принимает массив чисел и возвращает новый массив, содержащий только положительные числа.
*/

const getPositiveNumbers = (arrayNum) => {
    let resultArray = [];

    for (let element of arrayNum) {
        if (element > 0) {
            resultArray.push(element);
        }
    }

    return resultArray;
}

console.log(getPositiveNumbers([-9, 2, -3, 4, 6])); // Output: [ 2, 4, 6 ]