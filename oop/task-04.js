// ------------- задание 2.1: Часть 2: Инкапсуляция -------------

/*
Приватное свойство: Создайте класс Customer (Покупатель). У него должны быть публичное
свойство name и приватное свойство #customerID, которое генерируется как случайное число при создании объекта.
*/

class Customer {
    name;
    #customerID;

    constructor(name) {
        this.name = name;
        this.#customerID = Math.random();
    }

    get customerID() {
        return this.#customerID;
    }
}

const customer = new Customer("Ramil")

console.log(customer.customerID); // Output: 0.5762645479766284