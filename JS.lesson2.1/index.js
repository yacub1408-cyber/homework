
const weight = +prompt("Введите вес посылки в кг:");
const delivery = prompt("Введите тип доставки (standart, express, premium):");


if (weight <= 0) {
    alert("некорректный вес посылки");
}
else if (delivery === "standart" || delivery === "express" || delivery === "premium") {
    const baseWeight = (weight < 1 ? 5 : weight <= 5 ? 10 : 15);
    let coefficient;
    switch (delivery) {
        case "standart":
            coefficient = 1;
            break;
        case "express":
            coefficient = 1.5;
            break;
        case "premium":
            coefficient = 2;
            break;
    }
    const cost = baseWeight * coefficient;
    alert("Итоговая стоимость доставки:" + cost + "$")
}

else {
    alert("некорректный тип доставки")
}








