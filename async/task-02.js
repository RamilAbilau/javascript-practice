// ------------- задание 2: Создание и обработка промиса с ошибкой -------------

/*
Задача: Создайте промис, который пытается получить данные о несуществующем пользователе
(например, с id = 11). Внутри промиса проверьте response.ok. Если ответ "не окей",
отклоните (reject) промис с ошибкой. Обработайте эту ошибку с помощью .catch() и
выведите в консоль сообщение "Пользователь не найден".
URL: https://jsonplaceholder.typicode.com/users/11
*/

fetch("https://jsonplaceholder.typicode.com/users/11")
    .then(response => {
        if (!response.ok) {
            throw new Error("Пользователь не найден");
        }

        return response.json();
    })
    .then(user => {
        console.log(user);
    })
    .catch(error => {
        console.error(error.message);
    });

// Output: Пользователь не найден