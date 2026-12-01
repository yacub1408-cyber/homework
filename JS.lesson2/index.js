
const x = 35
const number = x % 2;

if (number === 0) {
    console.log("чётное");
} else {
    console.log("нечётное");
}

const age = 66;
const discount = (age < 18 ? 10 : age <= 65 ? 20 : 30);
console.log(discount)


switch (age) {
    case age < 18:
        discount = 10;
        break;
    case age <= 65:
        discount = 20;
        break;
    case age > 65:
        discount = 30;
        break;
}
console.log(discount)

const username = prompt("Введите имя пользователя:");
const password = +prompt("Введите пароль:");
if ((username === "user" || username === "admin") && password === 123456) {
    alert("доступ разрешён")
} else {
    alert("доступ запрещён")
}




















