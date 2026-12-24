// ------------- задание 9: Promise.race -------------

/*
Задача: Создайте два промиса. Первый должен успешно выполниться через 1 секунду,
второй — через 2 секунды. Используйте Promise.race, чтобы определить,
какой из них выполнился первым, и выведите его результат в консоль.
*/

const promise1 = new Promise((resolve) => {

    setTimeout(() => {
        resolve("Первый промис выполнен!");
    }, 1000);

});

const promise2 = new Promise((resolve) => {

    setTimeout(() => {
        resolve("Второй промис выполнен!");
    }, 2000);

});

Promise.race([promise1, promise2])
    .then(result => {
        console.log(result);
    });

// Output: Первый промис выполнен!