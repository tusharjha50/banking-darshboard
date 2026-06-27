// Initial Balance
var balance = 50000;

// Display balance
document.getElementById("balance").innerHTML = "₹" + balance;

// Deposit Function
document.getElementById("depositBtn").onclick = function () {

    var amount = Number(document.getElementById("depositAmount").value);

    if (amount > 0) {

        balance = balance + amount;

        document.getElementById("balance").innerHTML = "₹" + balance;

        document.getElementById("history").innerHTML +=
        "<tr><td>Today</td><td>Deposit</td><td>₹" +
        amount +
        "</td><td>Success</td></tr>";

        document.getElementById("depositAmount").value = "";

    } else {

        alert("Enter a valid amount.");

    }

};

// Withdraw Function
document.getElementById("withdrawBtn").onclick = function () {

    var amount = Number(document.getElementById("withdrawAmount").value);

    if (amount > 0 && amount <= balance) {

        balance = balance - amount;

        document.getElementById("balance").innerHTML = "₹" + balance;

        document.getElementById("history").innerHTML +=
        "<tr><td>Today</td><td>Withdraw</td><td>₹" +
        amount +
        "</td><td>Success</td></tr>";

        document.getElementById("withdrawAmount").value = "";

    } else {

        alert("Insufficient balance or invalid amount.");

    }

};

// Transfer Function
document.getElementById("transferBtn").onclick = function () {

    var name = document.getElementById("receiverName").value;

    var amount = Number(document.getElementById("transferAmount").value);

    if (name != "" && amount > 0 && amount <= balance) {

        balance = balance - amount;

        document.getElementById("balance").innerHTML = "₹" + balance;

        document.getElementById("history").innerHTML +=
        "<tr><td>Today</td><td>Transfer to " +
        name +
        "</td><td>₹" +
        amount +
        "</td><td>Success</td></tr>";

        document.getElementById("receiverName").value = "";
        document.getElementById("transferAmount").value = "";

    } else {

        alert("Enter valid details.");

    }

};