//  herat section
var heart = document.querySelectorAll(".heart");
let liked = false;

heart.forEach(heart => {
    heart.addEventListener("click", function () {
        liked = !liked
        if (liked) {
            heart.innerHTML = "&#10084";
            heart.style.color = "red"
        }
        else {
            heart.innerHTML = "&#9825";
            heart.style.color = "black"
        }
    })
})

// side navbar section
const menubtn = document.getElementById("menu-btn");
const sidenavbar = document.getElementById("side-navbar");
const closebtn = document.getElementById("close-btn")

menubtn.addEventListener("click", () => {
    sidenavbar.classList.toggle("active");
})

closebtn.addEventListener("click", () => {
    sidenavbar.classList.remove("active")
})

// collection page

const pone = document.getElementById("pone");
const ptwo = document.getElementById("ptwo")
const pthree = document.getElementById("pthree")
const pfour = document.getElementById("pfour")
const pfive = document.getElementById("pfive")
const psix = document.getElementById("psix")
const pseven = document.getElementById("pseven")
const peight = document.getElementById("peight")
const pnine = document.getElementById("pnine")

const summer = document.getElementById("summer")
const party = document.getElementById("party")
const beach = document.getElementById("beach")
const red = document.getElementById("red")

const blue = document.getElementById("blue")
const white = document.getElementById("white")
const green = document.getElementById("green")

const newarrival = document.getElementById("new")
const old = document.getElementById("old")

summer.addEventListener("change",function(){
    let summerHideDivs = ["pone","pthree","pfour","pnine"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

party.addEventListener("change",function(){
    let summerHideDivs = ["pone","pthree","pfour","pfive"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

beach.addEventListener("change",function(){
    let summerHideDivs = ["pone","psix","pseven","pnine"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

red.addEventListener("change",function(){
    let summerHideDivs = ["ptwo","pthree","pfive","pseven","peight","pnine"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

blue.addEventListener("change",function(){
    let summerHideDivs = ["pone","pfour","pfive","psix","pnine"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});
white.addEventListener("change",function(){
    let summerHideDivs = ["pone","pthree","pfour","pfive","psix"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

green.addEventListener("change",function(){
    let summerHideDivs = ["ptwo","psix","pseven","peight","pnine"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

newarrival.addEventListener("change",function(){
    let summerHideDivs = ["pone","pthree","pfour","pfive","psix"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});

old.addEventListener("change",function(){
    let summerHideDivs = ["ptwo","pseven","peight","pnine"];

    summerHideDivs.forEach(id => {
    const product = document.getElementById(id);
    if(this.checked){
      product.style.display = "none"; 
    } else {
      product.style.display = "block";
    }
  });
});




