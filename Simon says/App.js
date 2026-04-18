let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let btns = ["red","yellow","orange","green" ]
let h2 = document.querySelector("h2");

document.addEventListener("keypress",function() {
    if (started == false){
        console.log("game is started");
        started = true;

        levelup();

    }
});
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}


function levelup(){
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randcolor= btns[randIdx];
    let randbtn = document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    userSeq=[];
        setTimeout(() => {
        let randbtn = document.getElementById(randcolor);
        btnflash(randbtn);
    }, 500);

}

function  btnpress(){
    console.log(this);
    let btn=this;
    btnflash(this);
    let usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    let currentIndex=userSeq.length-1
        if (usercolor !== gameSeq[currentIndex]) {
        h2.innerText = "Game Over! Press any key to restart.";
        started = false;
        gameSeq = [];
        level = 0;
        return;
        }
    if (userSeq.length === gameSeq.length) {
        setTimeout(levelup,1000);
    }
        
    }


let button= document.querySelectorAll(".btn");
for (let btn of button) {
    btn.addEventListener("click", btnpress);
}
