function openPaymentModal(product) {
    document.getElementById('total-price').innerText = `$${product.price.toFixed(2)}`;
    
    document.getElementById('payment-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('payment-modal').style.display = 'none';
}

function processPayment() {
    const cardNumber = document.getElementById('card-number').value;
    const expiryDate = document.getElementById('expiry-date').value;
    const cvv = document.getElementById('cvv').value;

    if (cardNumber && expiryDate && cvv) {
        alert('Payment Successful! Thank you for your purchase.');
        closeModal();
    } else {
        alert('Please fill out all payment fields.');
    }
}
