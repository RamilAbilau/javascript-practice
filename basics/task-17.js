// ------------- задание 17: Объединение массивов -------------

/*
Объедините два массива [1, 2, 3] и [4, 5, 6] в один.
*/

const firstArray = [1, 2, 3];
const secondArray = [4, 5, 6];

const jointArray = firstArray.concat(secondArray);

console.log(jointArray); // [ 1, 2, 3, 4, 5, 6 ]