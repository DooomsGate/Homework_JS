let accountStatus = 'premium';
let username = 'Dima';
let cashbackPercentage = 0;
if(accountStatus === 'vip') {
    cashbackPercentage = 0.3;
} else if(accountStatus === 'premium') {
    cashbackPercentage = 0.2;
} else if(accountStatus === 'extended') {
    cashbackPercentage = 0.15;
} else {
    cashbackPercentage = 0.1;
}
console.log(username + ' | ' + accountStatus + ' аккаунт')
console.log('Вы получите ' + (cashbackPercentage*100) + ' % с покупок на бонусный счет.')