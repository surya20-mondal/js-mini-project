const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapBtn = document.querySelector(".swap-btn");
const historyList = document.querySelector(".history-list");
const themeToggleBtn = document.getElementById("themeToggle");

// Fill dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Update flag
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// Update exchange rate
const updateExchangeRate = async () => {
  try {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || isNaN(amtVal) || amtVal <= 0) {
      amtVal = 1;
      amount.value = "1";
    }

    const URL = `https://api.exchangerate.host/convert?from=${fromCurr.value}&to=${toCurr.value}&amount=${amtVal}`;
    console.log("Fetching URL:", URL);

    const response = await fetch(URL);
    const data = await response.json();
    console.log("API Response:", data);

    if (!data.success || !data.result) {
      throw new Error("Invalid API response");
    }

    const finalAmount = data.result.toFixed(2);
    const result = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

    msg.innerText = result;
    saveToHistory(result);
  } catch (error) {
    console.error("Error fetching rate:", error);
    msg.innerText = "Failed to fetch exchange rate.";
  }
};



// Save to recent conversions
const saveToHistory = (text) => {
  let li = document.createElement("li");
  li.innerText = text;
  historyList.prepend(li);
  if (historyList.children.length > 5) {
    historyList.removeChild(historyList.lastChild);
  }
};

// Swap currency
swapBtn.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

// Theme toggle
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Initial load
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});
