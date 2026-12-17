// ------------- задание 4.2: Часть 4: Полиморфизм и super -------------

/*
Использование super: Создайте родительский класс User с конструктором, который принимает name,
и методом greet(), выводящим "Привет, я User!". Затем создайте дочерний класс Admin,
который наследуется от User. В конструкторе Admin используйте super() для передачи name родителю.
*/

class User {
    name;

    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log("Привет, я User! А имя твоё " + this.name);
    }
}

class Admin extends User {
    constructor(name) {
        super(name);
    }
}

const user = new User("mini user");
user.greet(); // Output: Привет, я User! А имя твоё mini user

const admin = new Admin("mini admin");
admin.greet(); // Output: Привет, я User! А имя твоё mini admin