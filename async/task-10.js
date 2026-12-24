// ------------- задание 10: Асинхронный метод в классе -------------

/*
Задача: Создайте класс ApiService. В нём должен быть один async метод getData(endpoint),
который принимает часть URL (например, 'users/3' или 'posts/5') и возвращает данные с сервера.
Продемонстрируйте работу метода, получив данные о комментарии с id = 1.
URL: https://jsonplaceholder.typicode.com/comments/1
*/

class ApiService {

    async getData(endpoint) {
        const response = await fetch(`https://jsonplaceholder.typicode.com/${endpoint}`);

        if (!response.ok) {
            throw new Error("Не удалось получить данные");
        }

        return await response.json();
    }
}

const api = new ApiService();

try {
    const comment = await api.getData('comments/1');
    console.log(comment);
} catch (error) {
    console.error(error.message);
}

/* Output:
{
  postId: 1,
  id: 1,
  name: 'id labore ex et quam laborum',
  email: 'Eliseo@gardner.biz',
  body: 'laudantium enim quasi est quidem magnam voluptate ipsam eos\n' +
    'tempora quo necessitatibus\n' +
    'dolor quam autem quasi\n' +
    'reiciendis et nam sapiente accusantium'
}
*/