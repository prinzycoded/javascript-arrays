function printbank() {
    let bank = {
  accountHolder: "Ngozi Adeyemi",
  accountNumber: "0123456789",
  balance: 250000,
  transactions: [5000, -12000, 30000, -8500, 15000]
};
// Print account holder's name
console.log("Account Holder: " + bank.accountHolder);
for (let i = 0; i < bank.transactions.length; i++) {
    accountbalance = bank.balance += bank.transactions[i];
    console.log("Transaction " + (i + 1) + ": " + bank.transactions[i]);
    console.log("Updated Balance: " + accountbalance);
    }
}
printbank();