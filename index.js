const bill = document.getElementById("bill");
const tip = document.getElementById("tip");
const calculate = document.getElementById("calculate");
const total = document.getElementById("total");

function calculateTotal() {
    const billAmount = bill.value;
    const tipAmount = tip.value;
    const totalAmount = billAmount * (1 + tipAmount / 100);
    total.innerText = totalAmount.toFixed(2);
}

calculate.addEventListener("click", calculateTotal);