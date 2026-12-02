
import User from './user.js';
import { exchangeCurrency } from './currencyExchange.js';

const person = new User( prompt("Enter your first name:"), prompt("Enter your last name:"));

const greeting = document.getElementById("greeting");
greeting.textContent = `Welcome, ${person.fullName}!`;

const expenses = ["food", "rent","transportation", "entertainment", "utilities", "insurance", "others", "saving"];

let originalAmounts = {
  salary: 0,
  food: 0,
  rent: 0,
  transportation: 0,
  entertainment: 0,
  utilities: 0,
  insurance: 0,
  others: 0,
  saving: 0
};

let originalCurrency = "MYR";
let currentBalance = 0;

document.getElementById("calculate-btn").addEventListener("click", calculate);
function calculate() {
  const salary = Number(document.getElementById("salary").value) ;
  if (isNaN(salary) || salary <= 0) {
    alert("Please enter a valid salary amount.");
    return;
  }
let total = 0;
  for (let i = 0; i < expenses.length; i++) { 
const exp = Number(document.getElementById(expenses[i]).value);
if (isNaN(exp) || exp < 0) {
      alert(`Please enter a valid amount for ${expenses[i]}.`);
      return;
    }
    originalAmounts[expenses[i]] = exp;
    total += exp;

  }
originalAmounts.salary = salary;
currentBalance = salary - total;
originalCurrency = currencyDropdown.value;

updateBudgetStatus();

  const result = document.getElementById("result");
  result.style.backgroundColor = currentBalance >= 0 ? "#d4edda" : "#f8d7da";
  result.style.color = currentBalance >= 0 ? "#155724" : "#721c24";
  updateCurrency();
}

const currencyDropdown = document.getElementById("currency");

async function updateCurrency() {
  const selectedCurrency = currencyDropdown.value;
  let exchangeRate;
  try {
  exchangeRate = await exchangeCurrency(originalCurrency, selectedCurrency);
  }catch (error) {
  console.error(error);
  alert(`Unable to retrieve exchange rate. Please try again.`);
  return;
}
  //convert salary and expenses to the selected currency
  const convertedSalary = originalAmounts.salary * exchangeRate;
    document.getElementById("salary").value = convertedSalary.toFixed(2);
  for (let i = 0; i < expenses.length; i++) {
  const convertedExp = originalAmounts[expenses[i]] * exchangeRate;
  document.getElementById(expenses[i]).value = convertedExp.toFixed(2);
  }
  updateExpenseChart(exchangeRate);
  //convert Net Balance to the selected currency
  const convertedBalance = currentBalance * exchangeRate;
  const percent = convertedSalary > 0 ? ((convertedBalance/ convertedSalary) * 100).toFixed(1): "0.0";
  const result = document.getElementById("result");
  result.textContent = `Net Balance: ${selectedCurrency} ${convertedBalance.toFixed(2)} (${percent}% of income)`;
}

currencyDropdown.addEventListener("change", updateCurrency);
// Initialize the chart
const ctx = document.getElementById("expenseChart");
const expenseChart = new Chart(ctx, {
  type: "doughnut",

  data: {
    labels: [
      "Food",
      "Rent",
      "Transportation",
      "Entertainment",
      "Utilities",
      "Insurance",
      "Others",
      "Saving"
    ],

    datasets: [{
      label: "Expenses",
      data: [],
      backgroundColor: [
        "#FF6384",
        "#36A2EB",
        "#FFCE56",
        "#4BC0C0",
        "#9966FF",
        "#FF9F40",
        "#C9CBCF",
        "#70AD47"
      ]
    }]
  },

  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});

function updateExpenseChart(exchangeRate) {

  const expenseAmounts = expenses.map(function(expense) {
    return originalAmounts[expense] * exchangeRate;
  });

  expenseChart.data.datasets[0].data = expenseAmounts;

  expenseChart.update();
}
const budgetItems = [
  { id: "food-budget", key: "food",statusId: "food-status" },
  { id: "transportation-budget", key: "transportation", statusId: "transportation-status" },
  { id: "entertainment-budget", key: "entertainment", statusId: "entertainment-status" },
  { id: "utilities-budget", key: "utilities", statusId: "utilities-status" },
  { id: "others-expenses-budget", key: "others", statusId: "others-status" }
];

function updateBudgetStatus() {

  budgetItems.forEach(function(item) {

    const budget = Number(document.getElementById(item.id).value);

    const actual = originalAmounts[item.key] || 0;

    const status = document.getElementById(item.statusId);

    if (actual <= budget) {
      status.textContent = "Within Budget";
      status.className = "badge bg-success";
    } else {
      status.textContent = "Over Budget";
      status.className = "badge bg-danger";
    }

  });

}
budgetItems.forEach(function(item) {

  const slider = document.getElementById(item.id);

  const display = document.getElementById(`${item.id}-value`);

  slider.addEventListener("input", function() {

    display.textContent = slider.value;

    if (originalAmounts.salary > 0) {
      updateBudgetStatus();
    }

  });

});