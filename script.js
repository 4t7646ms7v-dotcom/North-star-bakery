let breadButton=document.getElementById("breadFavorite")

let cookieButton=document.getElementById("cookieFavorite")

let cakeButton=document.getElementById("cakeFavorite")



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
  toggleFavorite("Breads", breadButton); 
});

cookieButton.addEventListener("click", function() { 
  toggleFavorite("Cookies and Pastries", cookieButton);
});

cakeButton.addEventListener("click", function() { 
  toggleFavorite("Cakes", cakeButton);
         });
function restoreFavorite(product, button) {
   if (favorites.includes(product)) {
     button.textContent="Added to Favorites";
   }
}
restoreFavorite("Breads", breadButton);
restoreFavorite("Cookies and Pastries", cookieButton);
restoreFavorite("Cakes", cakeButton);
