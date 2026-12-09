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

let today=new Date();
  today.setHours(0,0,0,0);

    
let pickupDate=new Date(pickup.value+"T00:00:00");

 if (pickupDate < today) {
     alert("Pickup date cannot be in the past");
   return; }

  }
alert("Thank you for your request it has been received successfully");
  contactForm.reset()
   
   


  });
    

