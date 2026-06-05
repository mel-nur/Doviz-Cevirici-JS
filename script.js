const amount = document.querySelector("#amount");
const firstOption = document.querySelector("#firstCurrencyOption");
const secondOption = document.querySelector("#secondCurrencyOption");
const result = document.querySelector("#result");
const loading = document.querySelector("#loading");
const button = document.querySelector("#cevir-btn");

let kurlar = {}

async function fetchRates() {
    try {
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
        const data = await response.json();
        kurlar = data.rates;
        fillSelects();
        loading.style.display = "none";
    } catch(err) {
        console.log(err.message);
    }
}

fetchRates();

function fillSelects() {
    Object.keys(kurlar).forEach(kod => {
        const option = document.createElement("option");
        option.value = kod;
        option.textContent = kod;
        firstOption.appendChild(option);
        secondOption.appendChild(option.cloneNode(true));
    });
    firstOption.value = "USD";
    secondOption.value = "TRY";
}

function cevir() {
    let num = parseFloat(amount.value.trim());
    const kaynak = firstOption.value;
    const hedef = secondOption.value;
    if(isNaN(num) || num <= 0) return;

    let deger = num / kurlar[kaynak];
    let sonuc = deger * kurlar[hedef];
    result.value = sonuc.toFixed(2);
}

button.addEventListener("click", cevir);