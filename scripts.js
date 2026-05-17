let products = [
  {
    name: "product 1",
    price: 39,
    img: "products/1.webp",
    id: "product_1",
  },
  {
    name: "product 2",
    price: 49,
    img: "products/2.avif",
    id: "product_2",
  },
  {
    name: "product 3",
    price: 129,
    img: "products/3.avif",
    id: "product_3",
  },
  {
    name: "product 4",
    price: 239,
    img: "products/4.webp",
    id: "product_4",
  },
];

let cardsGrid = document.querySelector(".cards-grid");

function populateProductsGrid(productsParam) {
  cardsGrid.innerHTML = "";
  productsParam.forEach((product) => {
    let cardHtml = createHTMLProductCard(product);
    cardsGrid.innerHTML += cardHtml;
  });
}

function createHTMLProductCard(product) {
  let cardHtml = `
    <div class="card w-52 shadow-md">
    <div class="img-wrapper border h-52 w-52 overflow-hidden">
    <img class="h-full max-w-none" src="${product.img}" alt="" />
    </div>
    <div class="card-details p-2">
    <div class="flex justify-between items-center">
    <h3 class="product-name">${product.name}</h3>
    <i class="fas fa-heart cursor-pointer"></i>
    </div>
    <div class="flex justify-between items-center mt-2">
    <div class="price">$${product.price}</div>
    <button onclick="addItemToCart('${product.id}')" class="bg-blue-200 p-1">Add to Cart</button>
    </div>
    </div>
    </div>
    `;
  return cardHtml;
}

populateProductsGrid(products);

function filterProducts(products, maxPrice, searchTerm) {
  const price = Number(maxPrice);
  return products
    .filter((products) => {
      if (!price || isNaN(price)) return true;
      return products.price <= price;
    })
    .filter((products) => {
      if (!searchTerm) return true;
      return products.name.toLowerCase().includes(searchTerm.toLowerCase());
    });
}

let maxPriceInputElement = document.querySelector("#max-price");
let searchTermElement = document.querySelector("#search-term");

maxPriceInputElement.addEventListener("input", function () {
  let filteredProducts = filterProducts(
    products,
    maxPriceInputElement.value,
    searchTermElement.value,
  );
  populateProductsGrid(filteredProducts);
});

searchTermElement.addEventListener("input", function (){
    populateProductsGrid(
        filterProducts(products, maxPriceInputElement.value, searchTermElement.value)
    )
})

function sortPriceAsc(arrayofItems){
    let sortedArr = arrayofItems.sort(function (prod1, prod2) {
        return prod1.price - prod2.price;
    })
    return sortedArr;
}

function sortPriceDesc(arrayOfItems){
    let sortedArr = arrayOfItems.sort(function (prod1, prod2){
        return prod2.price - prod1.price;
    })
    return sortedArr;
}

document.querySelector(".sort-asc").addEventListener("click", function(){
    let sortedArr = sortPriceAsc(products);
    populateProductsGrid(sortedArr);
} )

document.querySelector(".sort-desc").addEventListener("click", function(){
    let sortedArr = sortPriceDesc(products);
    populateProductsGrid(sortedArr);
})
