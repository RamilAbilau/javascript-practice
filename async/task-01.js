// ------------- задание 1: Создание и обработка успешного промиса -------------

/*
Задача: Создайте промис, который использует fetch для получения данных о пользователе с id = 5.
Если запрос успешен, промис должен разрешиться (resolve) с данными пользователя.
Обработайте этот промис с помощью .then(), чтобы вывести в консоль имя и email пользователя.
URL: https://jsonplaceholder.typicode.com/users/5
*/

fetch("https://jsonplaceholder.typicode.com/users/5")
    .then((response) => {
        if (!response.ok) {
            throw new Error("Ошибка получения пользователя");
        }
        return response.json();
    })
    .then((user) => {
        console.log(`Name: ${user.name} ; Email: ${user.email}`);
    })
    .catch((error) => {
        console.error(error);
    });

// Output: Name: Chelsey Dietrich ; Email: Lucio_Hettinger@annie.ca