let breadButton=document.getElementById("breadFavorite")

let cookieButton=document.getElementById("cookieFavorite")

let cakeButton=document.getElementById("cakeFavorite")



let favorites= JSON.parse(localStorage.getItem("favorites")) || [];





breadButton.addEventListener("click", function () {
  if (!favorites.includes("Breads")) { 
    favorites.push("Breads");
    breadButton.textContent="Added to Favorites";
  } else { favorites= favorites.filter(function(product) {
    return product !=="Breads";
  });
  breadButton.textContent="Add To Favorites";
         }
 localStorage.setItem("favorites", JSON.stringify(favorites));
});
    

cookieButton.addEventListener("click", function() { 
  if (!favorites.includes("Cookies and Pastries")) {
    favorites.push("Cookies and Pastries"); 
  cookieButton.textContent="Added to Favorites";
  } else { favorites=favorites.filter(function(product) {
    return product !== "Cookies and Pastries";
  });
  cookieButton.textContent="Add to Favorites";
         }
  localStorage.setItem("favorites", JSON.stringify(favorites));
});

cakeButton.addEventListener("click", function() { 
  if(!favorites.includes("Cakes")) { 
    favorites.push("Cakes");
    cakeButton.textContent="Added to Favorites";
  } else { favorites=favorites.filter(function(product) {
    return product !== "Cakes";
  });
     cakeButton.textContent="Add to Favorites";    
         }
          localStorage.setItem("favorites", JSON.stringify(favorites));
         });
  
if (favorites.includes("Cookies and Pastries")) { 
  cookieButton.textContent=("Added to Favorites");}

if (favorites.includes("Cakes")){ 
  cakeButton.textContent=("Added to Favorites");}
  
    
