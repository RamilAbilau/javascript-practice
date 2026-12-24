// ------------- задание 5: Цепочка запросов с async/await -------------

/*
Задача: Напишите async функцию getUserAndPosts. Сначала получите данные о пользователе с id = 2.
Затем, используя его id, получите список его постов. Выведите в консоль имя пользователя и количество его постов.
URL 1: https://jsonplaceholder.typicode.com/users/2
URL 2: https://jsonplaceholder.typicode.com/posts?userId=2
*/

async function getUserAndPosts() {
    try {
        const userResponse = await fetch("https://jsonplaceholder.typicode.com/users/2");

        if (!userResponse.ok) {
            throw new Error("Ошибка получения пользователя");
        }

        const user = await userResponse.json();

        const postsResponse = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`);

        if (!postsResponse.ok) {
            throw new Error("Ошибка получения постов");
        }

        const posts = await postsResponse.json();

        console.log(`User: ${user.name} ; Number of posts: ${posts.length}`);

    } catch (error) {
        console.error(error.message);
    }
}

getUserAndPosts();

// Output: User: Ervin Howell ; Number of posts: 10