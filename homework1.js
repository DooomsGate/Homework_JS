let username = "Админ";
let userbalance = 7000;
if (username === "admin") {
    console.log("Администратор");
} else if (username === " ") {
    console.log("Гость");
} else {
    if (userbalance > 5000) {
        console.log("Вип-клиент");
    } else if (userbalance > 1000) {
        console.log("Постоянный покупатель");
    } else {
        console.log("Обычный покупатель");
    }
}