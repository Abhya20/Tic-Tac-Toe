let boxes = document.querySelectorAll(".box");
let turn = "X";
let msg  = document.querySelector("#msg");
let resetBtn = document.querySelector("#reset");
let winPattern = [[0,1,2],
                  [0,3,6],
                  [0,4,8],
                  [1,4,7],
                  [2,5,8],
                  [2,4,6],
                  [3,4,5],
                  [6,7,8]];
boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("Box is clicked");
        if(turn==="X"){
            box.innerText="X";
            turn="O"
        }
        else{
            box.innerText="O";
            turn="X";
        }
        box.disabled="true";
    checkWinner();
    });
});
let checkWinner = ()=>{
    for(let pattern of winPattern){
        let val1 = boxes[pattern[0]].innerText;
        let val2 = boxes[pattern[1]].innerText;
        let val3 = boxes[pattern[2]].innerText;
        if(val1!="" && val2!="" && val3!=""){
            if(val1 === val2 && val2 === val3){
                console.log(`Winner is ${val1}`);
                msg.innerText=`Winner is ${val1}`;   
                disableBoxes();         
            }
        }
    }
}
let disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled="true";
    }
}
resetBtn.addEventListener("click", ()=>{
    turn = "X"; 
    for(let box of boxes){
        box.innerText="";
         box.disabled = false;
        
        msg.innerText="";
    }
})