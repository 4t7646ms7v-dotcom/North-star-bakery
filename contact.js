let contactForm=document.getElementById("contactForm");
let request=document.getElementById("request");
let pickup=document.getElementById("pickup");
let details=document.getElementById("details");
let pickupError=document.getElementById("pickupError");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();
if (request.value==="preorder") {
  if (pickup.value==="") {
    pickupError.textContent="Please select a pre-order date";
    return; }

if (details.value==="") {
 pickupError.textContent="Please enter pickup date";
  return;}

let today=new Date();
  today.setHours(0,0,0,0);

    
let pickupDate=new Date(pickup.value+"T00:00:00");

 if (pickupDate < today) {
     pickupError.textContent="Pickup date cannot be in the past";
   return; }


  }

else if(request.value==="question") {
   if(details.value==="") {
     alert("Please fill in empty fields");
     return;
   }
}
  
alert("Thank you. Your request has been submitted successfully.");
  contactForm.reset()
   
   


  });
    

