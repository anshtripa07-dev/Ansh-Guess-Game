let Gobtn=document.getElementById("btn_go");
if(Gobtn){

Gobtn.addEventListener("click", function(){

    let r = document.getElementById("range").value;

    localStorage.setItem("range", r);
    console.log(localStorage.getItem("range"));

    window.location.href = "main_page.html";

});
}
let r= localStorage.getItem("range");
console.log(r);
const num = Math.floor(Math.random()*r)+1;
console.log(num);
function showpop_up(){
    document.getElementById("popup").style.display = "block";
}
function closepop_up(){
    document.getElementById("popup").style.display = "none";
}
function closeguess(){
    document.getElementById("guesscard").style.display = "none";
}
let checkbtn =document.getElementById("btn");
if(checkbtn){
let para = document.getElementById("stat");

        checkbtn.addEventListener("click",function(){
            let guess = Number(document.getElementById("guess").value);
            console.log(guess);
    if(guess>num){
           para.innerText="Your number is greater, try again";
           guess = Number(document.getElementById("guess").value);
    }
    else if(guess<num){
        para.innerText="Your number is smaller, try again";
        guess = Number(document.getElementById("guess").value);
    }
    else if(guess==num){
        para.innerText="Congratulations , You got it right";
        closeguess();
        showpop_up();

    }
    else{
        para.innerText="Your number is out of range, try again";
        guess = Number(document.getElementById("guess").value);
    }
});
}
let hbtn=document.getElementById("home");
if(hbtn){
document.getElementById("home").addEventListener("click",function(){
 window.location.href = "index.html";
});

document.getElementById("next").addEventListener("click",function(){
 window.location.href = "range.html";
});
}




