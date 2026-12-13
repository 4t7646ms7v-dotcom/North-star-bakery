let breadButton=document.getElementById("breadFavorite")

let cookieButton=document.getElementById("cookieFavorite")

let cakeButton=document.getElementById("cakeFavorite")


let products= ["Breads", "Cookies and Pastries", "Cakes"];
let favorites= JSON.parse(localStorage.getItem("favorites")) || [];


function toggleFavorite(product, button) {
if (!favorites.includes(product)) { 
   favorites.push(product);
  button.textContent="Added to Favorites";
  
}
else {
  favorites=favorites.filter(function(item) {
    return item !==product;
  });
button.textContent="Add to favorites";
}
  localStorage.setItem("favorites", JSON.stringify(favorites));
}



breadButton.addEventListener("click", function() {
  toggleFavorite(products[0], breadButton); 
});

cookieButton.addEventListener("click", function() { 
  toggleFavorite(products[1], cookieButton);
});

cakeButton.addEventListener("click", function() { 
  toggleFavorite(products[2], cakeButton);
         });
function restoreFavorite(product, button) {
   if (favorites.includes(product)) {
     button.textContent="Added to Favorites";
   }
}
restoreFavorite(products[0], breadButton);
restoreFavorite(products[1], cookieButton);
restoreFavorite(products[2], cakeButton);
