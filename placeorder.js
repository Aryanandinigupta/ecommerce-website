function placeorderitem() {
  document.getElementById("order-popup").style.display = "block";
}

function closePopup() {
  document.getElementById("order-popup").style.display = "none";
}

function confirmOrder() {
  const address = document.getElementById("address").value;
  const paymentType = document.querySelector('input[name="payment"]:checked').value;

  if (!address) {
    alert("Please enter your address.");
    return;
  }

  if (paymentType === 'online') {
    alert("Redirecting to payment gateway...");
  } else {
    alert("Order placed successfully with Cash on Delivery!");
  }

  let selectedCartItems = JSON.parse(localStorage.getItem('selectedCartItems')) || [];
      localStorage.setItem('order_cart', JSON.stringify(selectedCartItems));


  closePopup();
//   window.location.reload(); // refresh cart view
}


document.addEventListener("DOMContentLoaded", function () {
  const onlineRadio = document.getElementById("online");
  const codRadio = document.getElementById("cod");
  const onlineOptions = document.getElementById("online-options");

  onlineRadio.addEventListener("change", () => {
    onlineOptions.style.display = "block";
  });

  codRadio.addEventListener("change", () => {
    onlineOptions.style.display = "none";
  });
});



    