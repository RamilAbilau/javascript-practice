// ------------- задание 9: Объекты (создание и доступ к свойствам) -------------

/*
Создайте объект user с полями(ключами) name, age, isAdmin.
Измените возраст и добавьте новое поле email.
*/

const user = {
    name: 'Ramil',
    age: 25,
    isAdmin: false,
};

user.age = 26;
user.email = "some@mail.com";

console.log(user); // { name: 'Ramil', age: 26, isAdmin: false, email: 'some@mail.com' }