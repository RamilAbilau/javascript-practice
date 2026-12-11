// ------------- задание 13: Работа с объектами (перебор) -------------

/*
Дан объект { name: "John", age: 25, city: "New York" }.
Выведите все его ключи и значения.
*/

const person = {
    name: "John",
    age: 25,
    city: "New York"
}

for (let field in person) {
    console.log(field + ": " + person[field]);
}

/*
name: John
age: 25
city: New York
*/