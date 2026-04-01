let boxes = document.querySelectorAll ('.box');
let resetBtn = document.querySelector ('#reset');
let newBtn = document.querySelector ('#new');
let msgContainer = document.querySelector ('.msg-Container');
let para = document.querySelector ('#msg');
console.log (newBtn, msgContainer, para);
let turn0 = true;
let winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
let enAble=()=>{
    for(let box of boxes){
box.disable=false;
box.innerText="";
    }
};
const resetGame=()=>{
    turn0=true;
    msgContainer.classList.add("hide");
    enAble();
    resetBtn.classList.remove("hide");
}
boxes.forEach (box => {
  box.addEventListener ('click', () => {
    if (turn0) {
      box.innerText = '0';
      turn0 = false;
    } else {
      box.innerText = 'X';
      turn0 = true;
    }
    box.disabled = true;
    checkWinner ();
  });
});
let disable=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
let showWinner = winner => {
  msg.innerText = `Congratulation you are Winner ${winner}`;
  msgContainer.classList.remove ('hide');
  disable();
  resetBtn.classList.add("hide");
};

let checkWinner = () => {
  for (pattren of winPatterns) {
    let pos0 = boxes[pattren[0]].innerText;
    let pos1 = boxes[pattren[1]].innerText;
    let pos2 = boxes[pattren[2]].innerText;
    if (pos0 != '' && pos1 != '' && pos2 != '') {
      if (pos0 == pos1 && pos1 == pos2) {
        console.log ('wniner is ', boxes[pattren[2]].innerText);
        showWinner (pos0);
        
      }
    }
  }
};
newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame)