let turn="X";
let Xseq =[];
let Oseq =[];
const winningCombos = [
    ["0","1","2"], 
    ["3","4","5"], 
    ["6","7","8"], 
    ["0","3","6"], 
    ["1","4","7"], 
    ["2","5","8"],
    ["0","4","8"], 
    ["2","4","6"] 
];
let h2 = document.querySelector("h2");
const clickSound = new Audio("turn.wav");
const resetBtn = document.querySelector(".reset");
resetBtn.addEventListener("click", resetGame);

    function checkWinner(seq) {
    return winningCombos.some(combo => 
        combo.every(id => seq.includes(id))
    );

}
function resetGame(){
   const btns = document.querySelectorAll(".cell");
    btns.forEach(btn => btn.innerText = "");
    Xseq = [];
    Oseq = [];
    turn = "X";
    h2.innerText = "Start Game!";


}
function toggleturn(){
    if(turn=="X"){
        turn="O";
    }
    else{
        turn="X";
    }
}
function pressbutton(){
    let btn=this;
    if (btn.innerText === ""){
        btn.innerText = turn;
        clickSound.play();
    
    const id = btn.getAttribute("id");
    if(turn=="X"){
        Xseq.push(id);
        if(checkWinner(Xseq)){
            h2.innerText=`winner is ${turn}`;
            setTimeout(resetGame,1000);

        }

    }else{
        Oseq.push(id);
        if(checkWinner(Oseq)){
            h2.innerText=`winner is ${turn}`;
            setTimeout(resetGame,1000);
        
    }
    

    }
    toggleturn();
}
}
let btns=document.querySelectorAll(".cell");
btns.forEach(function(cell) {
    cell.addEventListener("click", pressbutton);
})
