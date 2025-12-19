const API = "/expenses";

const form = document.getElementById("expenseForm");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const expense = {
    title: title.value,
    amount: amount.value,
    category: category.value
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense)
  });

  form.reset();
  loadExpenses();
});

async function loadExpenses() {
  const res = await fetch(API);
  const data = await res.json();

  list.innerHTML = "";
  let total = 0;

  data.forEach(e => {
    total += e.amount;
    list.innerHTML += `<li>${e.title} - ₹${e.amount}</li>`;
  });

  totalEl.innerText = total;
}

loadExpenses();
