// ------------- задание 1.1: Часть 1: Классы и Объекты -------------

/*
Создание класса: Создайте класс Product (Товар) с двумя свойствами:
name (название) и price (цена). Не забудьте про конструктор.
*/

class Product {
    name;
    price;

    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

const product = new Product("PlayStation", 999);

console.log(product); // Product { name: 'PlayStation', price: 699 }