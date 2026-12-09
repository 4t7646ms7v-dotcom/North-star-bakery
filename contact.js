let contactForm=document.getElementById("contactForm");
let request=document.getElementById("request");
let pickup=document.getElementById("pickup");
let details=document.getElementById("details");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();
  if (request.value==="preorder") {
  if (pickup.value==="") {
    alert("Please select a pickup date for your preorder.");
    return; }

if (details.value==="") {
  alert("Please enter  item details.");
  return;}
  
  }
});
    

