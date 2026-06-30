let boxes=document.querySelectorAll(".box");
let button=document.querySelector("#restart");
let para=document.querySelector("#message");
winpartterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
let turnO=true;
for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener("click",function(){
        console.log("box was clicked");
        if(turnO==true){
            boxes[i].innerText="O";
            turnO=false;
        }else{
            boxes[i].innerText="X";
            turnO=true;
        }
        boxes[i].disabled=true;
        checkwinner();
    });
};
function checkwinner(){
    for(let i=0;i<winpartterns.length;i++){
        let pos1=winpartterns[i][0];
        let pos2=winpartterns[i][1];
        let pos3=winpartterns[i][2];

        let val1=boxes[pos1].innerText;
        let val2=boxes[pos2].innerText;
        let val3=boxes[pos3].innerText;

        if(val1==val2&& val2==val3 && val1!==""){
            para.innerText="Winner is:"+val1;
             disablebtn();
        }
    }
};
function disablebtn(){
  for(let i=0;i<boxes.length;i++){
    boxes[i].disabled=true;
  }
};
function resetbtn(){
    turnO=true;
    para.innerText="";
   for(let i=0;i<boxes.length;i++){
     boxes[i].innerText="";
     boxes[i].disabled=false;
   }
}
button.addEventListener("click",resetbtn);
