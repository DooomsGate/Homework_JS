let user = "Alina";
let orderOwner = "Dima";
if (user === orderOwner || user === "admin") {
    console.log("Редактирование разрешено");
} else {
    console.log("Заказ нельзя редактировать");
}
