for (let i = 0; i <= 20; i++) {
    if (i % 4 === 0) {
        continue;
    }
    console.log(i);
}
const n = Number(prompt("Введите число:"));
let factorial = 1;

for (let i = 1; i <= n; i++) {
    factorial *= i;
}

for (let row = 1; row <= 4; row++) {
    let line1 = "";
    for (let cell = 1; cell <= 4; cell++) {
        line1 += "X 0 ";
    }
    console.log(line1);
    let line2 = "";
    for (let cell2 = 1; cell2 <= 4; cell2++) {
        line2 += "0 X ";
    }
    console.log(line2);
}

