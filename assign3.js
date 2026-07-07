const products = [
    "Laptop",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Headphones",
    "Speaker",
    "Mobile",
    "Tablet",
    "Camera",
    "Printer"
];

let search = document.getElementById("search");
let productList = document.getElementById("productList");

// Function to display products
function displayProducts(items) {

    productList.innerHTML = "";

    if (items.length === 0) {
        let li = document.createElement("li");
        li.innerText = "No products found.";
        productList.appendChild(li);
        return;
    }

    items.forEach(function(product) {
        let li = document.createElement("li");
        li.innerText = product;
        productList.appendChild(li);
    });
}

// Display all products initially
displayProducts(products);

// Search while typing
search.addEventListener("keyup", function() {

    let searchValue = search.value.toLowerCase();

    let filteredProducts = products.filter(function(product) {
        return product.toLowerCase().includes(searchValue);
    });

    displayProducts(filteredProducts);

});