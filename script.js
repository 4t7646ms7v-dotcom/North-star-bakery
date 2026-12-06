let breadButton=document.getElementById("breadFavorite")

let cookieButton=document.getElementById("cookieFavorite")

let cakeButton=document.getElementById("cakeFavorite")

let favorites= JSON.parse(localStorage.getItem("favorites")) || [];
