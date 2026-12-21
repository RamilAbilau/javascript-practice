// ------------- задание 1.3: Часть 1: Классы и Объекты -------------

/*
Создание экземпляров: Создайте два экземпляра класса Product: "Телефон" за 50000 и
"Ноутбук" за 120000. Выведите в консоль их названия и цены со скидкой 15%.
*/

class Product {
    name;
    price;

    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getPriceWithDiscount(discount) {
        return this.price * ((100 - discount) / 100);
    }
}

const phone = new Product("Телефон", 50000);
const laptop = new Product("Ноутбук", 120000);

console.log(`${phone.name} со скидкой 15% : ${phone.getPriceWithDiscount(15)}`);
console.log(`${laptop.name} со скидкой 15% : ${laptop.getPriceWithDiscount(15)}`);

/*
Output:
Телефон со скидкой 15% : 42500
Ноутбук со скидкой 15% : 102000
*/