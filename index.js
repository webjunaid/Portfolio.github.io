var burgermenu = document.querySelector("#bar");
var navburger = document.querySelector(".burger-nav");

let a = 0;
burgermenu.addEventListener("click",function(){
    if(a==0){
    navburger.style.display= "inline";


    a++;
    }else{
    navburger.style.display= "none";

    a=0;
    }


    
})
