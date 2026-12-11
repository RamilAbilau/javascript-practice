// ------------- задание 16: Поиск в массиве -------------

/*
Дан массив [10, 20, 30, 40, 50].
Проверьте, есть ли в нем число 30.
*/

const numArray = [10, 20, 30, 40, 50];
let has30 = false;

for (let element of numArray) {
    if (element === 30) {
        has30 = true;
    }
}

if (has30) {
    console.log("There is an element with value '30' in the numArray!");
} else {
    console.log("There is NO element with value '30' in the numArray!");
}

// Output: There is an element with value '30' in the numArray!