// const countryList = {
//   USD: "US",
//   INR: "IN",
//   EUR: "EU",
//   GBP: "GB",
//   JPY: "JP",
//   AUD: "AU",
//   CAD: "CA",
//   CHF: "CH",
//   CNY: "CN",
//   HKD: "HK",
//   NZD: "NZ",
//   SGD: "SG",
//   KRW: "KR"
// };

const API_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") {
      option.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      option.selected = true;
    }

    select.appendChild(option);
  }

  select.addEventListener("change", (e) => updateFlag(e.target));
}

function updateFlag(element) {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

async function updateExchangeRate() {
  const amountInput = document.querySelector(".amount input");
  let amount = parseFloat(amountInput.value);

  if (isNaN(amount) || amount < 1) {
    amount = 1;
    amountInput.value = "1";
  }

  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    const rates = data["eur"];

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    // Step 1: EUR → TO
    // Step 2: EUR → FROM
    // Final rate = rate_EUR_to_TO / rate_EUR_to_FROM
    const rateTo = rates[to];
    const rateFrom = rates[from];

    const finalRate = rateTo / rateFrom;
    const finalAmount = (amount * finalRate).toFixed(2);

    msg.innerText = `${amount} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    msg.innerText = "Error fetching exchange rate.";
    console.error("Fetch error:", err);
  }
}

btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", updateExchangeRate);
