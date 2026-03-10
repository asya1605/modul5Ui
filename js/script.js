// Shop Now button
document.getElementById("shopBtn").addEventListener("click", function() {
    alert("Welcome to Pink Beauty!");
});

// Buy buttons
document.querySelectorAll(".buyBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Product added to cart!");
    });
});