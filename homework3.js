let bonusBalance = 500;
let numberBuying = 1;
let standartPercent = 0.1;
let extraPercent = 0.2;
let allowances = 0.05;
let balance = 4000;
let percent = " ";
if (numberBuying >= 5) {
    percent = (extraPercent + allowances);
} else if (numberBuying >=2 && numberBuying < 5) {
    percent = extraPercent;
} else  {
    percent = standartPercent;
}
console.log("Процент от покупки: " + (balance * percent) + " %");
