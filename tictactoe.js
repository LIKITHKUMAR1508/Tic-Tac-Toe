console.log("Welcome to game");
let turno="X";
let music=new Audio("tictactoemusic.mp3");
let gameover=new Audio("tictactoegameover.mp3");
let audiot=new Audio("tictactoeting.mp3")
let go=false;
const changeturn=()=>{
    return turno==="X"?"O":"X";
}
const checkwin=()=>{
    let boxtext=document.getElementsByClassName("boxtext");
    wins=[[0,1,2,42,-84,0],[3,4,5,39,86,0],[6,7,8,37,259,0],[0,3,6],[1,4,7, 45,91,90],[2,3,8],[0,4,8],[2,4,6]];
    wins.forEach(e => {
        if((boxtext[e[0]].innerText===boxtext[e[1]].innerText)&&(boxtext[e[1]].innerText===boxtext[e[2]].innerText)&&(boxtext[e[0]].innerText!="")){
            document.getElementsByClassName("turn")[0].innerText=boxtext[e[0]].innerText+" WON";
            document.querySelector(".gif").getElementsByTagName("img")[0].style.width="200px"
            go=true;
        } 
    });
    
}
music.play()
let boxes=document.getElementsByClassName("element");
Array.from(boxes).forEach(element=>{
    let boxtext=element.querySelector(".boxtext");
    element.addEventListener('click',()=>{
        if(boxtext.innerText===''){
            boxtext.innerText=turno;
            audiot.play();
            turno=changeturn();
            checkwin();
            if(!go)
             document.getElementsByClassName("turn")[0].innerText=`Turn For ${turno}`;
        }
    })
})
reset=document.querySelector(".reset");
reset.addEventListener('click',()=>{
        let boxtext=document.querySelectorAll(".boxtext");
        Array.from(boxtext).forEach(element=>{
            element.innerText="";
        });
        turno="X";
        go=false;
        document.getElementsByClassName("turn")[0].innerText=`Turn For ${turno}`;
        document.querySelector(".gif").getElementsByTagName("img")[0].style.width="0px"
})