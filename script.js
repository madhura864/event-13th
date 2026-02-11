function darkMode(){
document.body.style.background="black";
document.body.style.color="white";
}

let total=0;
let cart="";

function goMenu(){
window.location.href="menu.html";
}

function addToCart(item,price){
total+=price;
cart+=item+" - ₹"+price+"<br>";
document.getElementById("cart").innerHTML=cart;
document.getElementById("total").innerHTML="Total: ₹"+total;
}

function sendMsg(){
alert("Message sent successfully!");
}

function login(){
let u=document.getElementById("user").value;
let p=document.getElementById("pass").value;

if(u=="admin" && p=="1234"){
alert("Login successful!");
window.location.href="index.html";
}
else{
alert("Invalid login");
}
}

function generateBill(){
if(total==0){
alert("Cart empty");
}
else{
alert("Your Bill\n"+cart+"\nTotal: ₹"+total+"\nThank you visit again!");
}
}

let images=["pizza.jpg","burger.jpg","pasta.jpg","coffee.jpg"];
let i=0;

setInterval(function(){
document.getElementById("slide").src=images[i];
i=(i+1)%images.length;
},2000);


