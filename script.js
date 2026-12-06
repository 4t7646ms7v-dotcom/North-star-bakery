let breadButton=document.getElementById("breadFavorite")

let cookieButton=document.getElementById("cookieFavorite")

let cakeButton=document.getElementById("cakeFavorite")



let favorites= JSON.parse(localStorage.getItem("favorites")) || [];





breadbutton.addEventListener("click", function () {
  if (!favorites.includes("Breads")) { 
    favorites.push("Breads");
    breadButton.textContent="Added to Favorites";
    localStorage.setItem("favorites", JSON.stringify(favorites));

cookieButton.addEventListener("click", function() { 
  if (!favorites.includes("Cookies")) {
    favorites.push("Cookies"); 
  cookieButton.textContent="Added to Favorites";
    localStorage.setItem("favorites", JSON.stringify(favorites));
