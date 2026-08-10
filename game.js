let userscore=0;
let compscore=0;

const userscorep=document.querySelector("#user-score")
const compscorep=document.querySelector("#computer-score")

//const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const gencomp=()=>{
    const options=["rock", "paper",'scissors'];
   const randId= Math.floor(Math.random()*3);
   return options[randId];

}
const drawgame =() =>{
    msg.innerText="Game was Draw"
       msg.style.backgroundColor="blue";


};

const showwinner =(uwin,userchoice,cmputerchoice) => {
    if (uwin){
       // console.log("You win !");
      userscore++;
       userscorep.innerText=userscore;
       msg.innerText=`You Win ! Your ${userchoice} beats ${cmputerchoice}`;
       msg.style.backgroundColor="green";
    }else{
        compscore++;
       compscorep.innerText=compscore;
        console.log("You lose !");
        msg.innerText=`You Loose !  Computer's ${cmputerchoice} beats ${userchoice}`;
       msg.style.backgroundColor="red";

    }
}

const playgame=(userchoice) =>{
  console.log("user Choice :", userchoice);
   const cmputerchoice=gencomp();
   console.log(cmputerchoice)


   if(userchoice==cmputerchoice){
     drawgame();
     
   }else{
    let uwin=true;
    if(userchoice==="rock"){
        uwin=cmputerchoice==="paper" ? false:true;

    }
    else if(userchoice==="paper"){
       uwin= cmputerchoice==="scissors"?false:true;
    }else{
        cmputerchoice==="rock"?false:true;
    }
    showwinner(uwin,userchoice,cmputerchoice);
   }


}

const choices=document.querySelectorAll(".choice");
//console.log(choices)
choices.forEach((choice)=>{
    choice.addEventListener("click",() =>{
        const userchoice=choice.getAttribute("id");
        //console.log(userchoice);
        playgame(userchoice)
    });
});