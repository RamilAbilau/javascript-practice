// ------------- задание 2.2: Часть 2: Инкапсуляция -------------

/*
Публичный метод для приватного свойства: Добавьте в класс Customer публичный метод getCustomerInfo(),
который будет возвращать строку вида: "Покупатель: [имя], ID: [айди]".
Убедитесь, что получить доступ к #customerID напрямую невозможно.
*/

class Customer {
    name;
    #customerID;

    constructor(name) {
        this.name = name;
        this.#customerID = Math.random();
    }

    getCustomerInfo() {
        return "Покупатель: " + this.name + ", ID: " + this.#customerID;
    }
}

const customer = new Customer("Ramil");

console.log(customer.getCustomerInfo()); // Output: Покупатель: Ramil, ID: 0.17809717686992044

console.log(customer.customerID); // Output: undefined