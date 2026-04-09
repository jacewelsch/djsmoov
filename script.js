document.getElementById("year").textContent = new Date().getFullYear();

const packageSelect = document.getElementById("packageSelect");
const priceLabel = document.getElementById("priceLabel");

function updatePrice() {
  const selected = packageSelect.options[packageSelect.selectedIndex];
  const price = selected && selected.dataset.price;
  priceLabel.textContent = price ? "$" + price : "$—";
}

packageSelect.addEventListener("change", updatePrice);
updatePrice();
