// ------------- задание 8: Promise.all -------------

/*
Задача: Напишите async функцию getParallelData. Используя Promise.all,
одновременно запросите данные о пользователе с id = 1 и список всех альбомов.
Выведите в консоль имя пользователя и количество полученных альбомов.
URL 1: https://jsonplaceholder.typicode.com/users/1
URL 2: https://jsonplaceholder.typicode.com/albums
*/

async function getParallelData() {
    try {
        const [userResponse, albumsResponse] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1"),
            fetch("https://jsonplaceholder.typicode.com/albums")
        ]);

        if (!userResponse.ok || !albumsResponse.ok) {
            throw new Error("Ошибка получения данных");
        }

        const user = await userResponse.json();
        const albums = await albumsResponse.json();

        console.log(`User: ${user.name} ; Number of albums: ${albums.length}`);

    } catch (error) {
        console.error(error.message);
    }
}

getParallelData();

// Output: User: Leanne Graham ; Number of albums: 100