function searchCatalog() {
    const searchInput = document.getElementById('catalog-search-input').value;
    if (searchInput.trim() !== "") {
        window.location.href = `search.html?query=${encodeURIComponent(searchInput)}`;
    } else {
        alert("Please enter a search term.");
    }
}

function addToCart(bookTitle) {
    alert(`${bookTitle} has been added to your cart.`);
}
