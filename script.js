document.getElementById("year").textContent = new Date().getFullYear();

const packageSelect = document.getElementById("packageSelect");
const priceLabel = document.getElementById("priceLabel");

function updatePrice() {
  const val = packageSelect.value || "";
  if (val.includes("$700")) priceLabel.textContent = "$700";
  else if (val.includes("$400")) priceLabel.textContent = "$400";
  else priceLabel.textContent = "$—";
}

packageSelect.addEventListener("change", updatePrice);
updatePrice();