let bank = {
    accounts: []
};

// Load saved data
function loadData() {
    let data = localStorage.getItem("bankData");
    if (data) {
        bank.accounts = JSON.parse(data);
    }
}
loadData();

// Save data
function saveData() {
    localStorage.setItem("bankData", JSON.stringify(bank.accounts));
}

// Generate account number
function generateAccountNumber() {
    return Math.floor(1000 + Math.random() * 9000);
}

// Create account
function createAccount(name, balance) {
    let accNo = generateAccountNumber();

    let account = {
        accountNumber: accNo,
        name: name,
        balance: balance,
        transactions: []
    };

    bank.accounts.push(account);
    saveData();

    return accNo;
}

// Find account
function findAccount(accNo) {
    return bank.accounts.find(acc => acc.accountNumber === accNo);
}

// Deposit
function deposit(accNo, amount) {
    let acc = findAccount(accNo);
    if (!acc) return "Account not found";

    acc.balance += amount;
    acc.transactions.push(`Deposited ₹${amount}`);
    saveData();

    return "Deposit successful";
}

// Withdraw
function withdraw(accNo, amount) {
    let acc = findAccount(accNo);
    if (!acc) return "Account not found";

    if (acc.balance < amount) return "Insufficient balance";

    acc.balance -= amount;
    acc.transactions.push(`Withdrawn ₹${amount}`);
    saveData();

    return "Withdraw successful";
}

// Transfer
function transfer(from, to, amount) {
    let sender = findAccount(from);
    let receiver = findAccount(to);

    if (!sender || !receiver) return "Invalid account";

    if (sender.balance < amount) return "Insufficient balance";

    sender.balance -= amount;
    receiver.balance += amount;

    sender.transactions.push(`Transferred ₹${amount} to ${to}`);
    receiver.transactions.push(`Received ₹${amount} from ${from}`);

    saveData();
    return "Transfer successful";
}

// ---------------- UI HANDLERS ----------------

// Create
function handleCreate() {
    let name = document.getElementById("name").value;
    let balance = Number(document.getElementById("balance").value);

    let accNo = createAccount(name, balance);

    document.getElementById("output").innerText =
        "Account Created! Number: " + accNo;
}

// Deposit
function handleDeposit() {
    let acc = Number(document.getElementById("accNo").value);
    let amt = Number(document.getElementById("amount").value);

    let result = deposit(acc, amt);
    document.getElementById("output").innerText = result;
}

// Withdraw
function handleWithdraw() {
    let acc = Number(document.getElementById("accNoW").value);
    let amt = Number(document.getElementById("amountW").value);

    let result = withdraw(acc, amt);
    document.getElementById("output").innerText = result;
}

// Transfer
function handleTransfer() {
    let from = Number(document.getElementById("fromAcc").value);
    let to = Number(document.getElementById("toAcc").value);
    let amt = Number(document.getElementById("amountT").value);

    let result = transfer(from, to, amt);
    document.getElementById("output").innerText = result;
}

// Check balance
function handleCheck() {
    let acc = Number(document.getElementById("accCheck").value);

    let account = findAccount(acc);

    if (account) {
        document.getElementById("output").innerText =
            "Balance: ₹" + account.balance;
    } else {
        document.getElementById("output").innerText =
            "Account not found";
    }
}

// Transactions
function handleTransactions() {
    let acc = Number(document.getElementById("accTrans").value);
    let account = findAccount(acc);

    if (!account) {
        document.getElementById("output").innerText = "Account not found";
        return;
    }

    document.getElementById("output").innerText =
        account.transactions.join(" | ");
}