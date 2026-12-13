let contactForm=document.getElementById("contactForm");
let request=document.getElementById("request");
let pickup=document.getElementById("pickup");
let details=document.getElementById("details");
let pickupError=document.getElementById("pickupError");
let detailsError=document.getElementById("detailsError");


contactForm.addEventListener("submit", function(event) {
  event.preventDefault();
  pickupError.textContent="";
  detailsError.textContent="";
  let isValid=true; 

  
if (request.value==="preorder") {
  if (pickup.value==="") {
    pickupError.textContent="Please select a pre-order date";
    isValid=false; }

if (details.value==="") {
 detailsError.textContent="Please enter item details.";
  isValid=false;}
let today=new Date();
  today.setHours(0,0,0,0);

    
let pickupDate=new Date(pickup.value+"T00:00:00");

 if (pickupDate < today) {
     pickupError.textContent="Pickup date cannot be in the past";
  isValid=false; }


  }

else if(request.value==="question") {
   if(details.value==="") {
     detailsError.textContent="Please enter your question.";
     isValid=false;
   }
}
if (!isValid) { 
  return; }

  
alert("Thank you. Your request has been submitted successfully.");
  contactForm.reset()
   
   


  });
    

