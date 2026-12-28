
async function run() {
    const chalk = (await import('chalk')).default;
    console.log(chalk.blue('Hello, npm!'));
    console.log(chalk.red.bold('This is an important message.'));
    console.log(chalk.green('Success!'));
}

run();

/* Output:
Hello, npm! - синего цвета
This is an important message. - красного цвета
Success! - зеленого цвета

Ответ к 7 заданию: express - последняя версия 5.3.0 и прямых зависимостей - 28
*/