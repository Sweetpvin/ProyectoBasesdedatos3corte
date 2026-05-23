async function trackBuyEvent(productName, price) {
  console.log(`Tracking buy event for: ${productName}`);
  try {
    await fetch("http://localhost:3000/tracking/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventType: "purchase_click",
        productName: productName,
        price: price
      })
    });
    alert("Interaction recorded for analytics!");
  } catch (error) {
    console.error("Failed to track event", error);
  }
}

// Add listeners to all buy buttons
document.addEventListener("DOMContentLoaded", () => {
  const buyButtons = document.querySelectorAll(".buy-btn");
  buyButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      const productCard = e.target.closest(".product");
      const productName = productCard.querySelector("h2").innerText;
      const priceText = productCard.querySelector(".price").innerText;
      const price = parseFloat(priceText.replace(/[^0-9.-]+/g, ""));
      
      trackBuyEvent(productName, price);
    });
  });
});
