    const userInput = document.getElementById("otkoq");
    const formOne = document.getElementById("from");
    const dokoq = document.querySelector("#dokoq");
    const toTwo = document.querySelector("#to");
    const btn = document.querySelector("#convert");
    const result = document.querySelector("#result");

    const rates = {
    USD: 1,
    EUR: 0.92,
    BGN: 1.80,  // 1 USD = ~1.80 BGN
    GBP: 0.77
    };

btn.addEventListener("click", function() {
    let amount = userInput.value; //valuta
    let from = formOne.value; // ot koq
    let to = toTwo.value; // kum koq
    let convert = ((amount / rates[from]) * rates[to]).toFixed(2); // calculaciq
    result.innerHTML = convert + ` ${to}`; //pokaji rezult v p
});





