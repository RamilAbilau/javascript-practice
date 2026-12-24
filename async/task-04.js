// ------------- задание 4: Получение списка дел -------------

/*
Задача: Напишите async функцию getTodos, которая получает список всех дел.
Выведите в консоль первые 10 дел. Используйте async/await и try/catch.
URL: https://jsonplaceholder.typicode.com/todos
*/

async function getTodos() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");

        if (!response.ok) {
            throw new Error("Ошибка получения списка дел");
        }

        const todos = await response.json();

        for (let i = 0; i < 10; i++) {
            console.log(todos[i]);
        }

    } catch (error) {
        console.error(error.message);
    }
}

getTodos();

/*
{ userId: 1, id: 1, title: 'delectus aut autem', completed: false }
{
  userId: 1,
  id: 2,
  title: 'quis ut nam facilis et officia qui',
  completed: false
}
{ userId: 1, id: 3, title: 'fugiat veniam minus', completed: false }
{ userId: 1, id: 4, title: 'et porro tempora', completed: true }
{
  userId: 1,
  id: 5,
  title: 'laboriosam mollitia et enim quasi adipisci quia provident illum',
  completed: false
}
{
  userId: 1,
  id: 6,
  title: 'qui ullam ratione quibusdam voluptatem quia omnis',
  completed: false
}
{
  userId: 1,
  id: 7,
  title: 'illo expedita consequatur quia in',
  completed: false
}
{
  userId: 1,
  id: 8,
  title: 'quo adipisci enim quam ut ab',
  completed: true
}
{
  userId: 1,
  id: 9,
  title: 'molestiae perspiciatis ipsa',
  completed: false
}
{
  userId: 1,
  id: 10,
  title: 'illo est ratione doloremque quia maiores aut',
  completed: true
}
*/