
let answers = document. getElementsByClassName("answers");
let iconPlus = document.getElementsByClassName("icon-plus");
let removeAns = document.getElementsByClassName("icon-minus");
let questions = document.getElementsByClassName("questions");

console.log(answers);
function showAns1(){
    answers[0].style.display ="inline";
    removeAns[0].style.display ="inline";
    iconPlus[0].style.display ="none";

}
function showAns2(){
    answers[1].style.display ="inline";
    removeAns[1].style.display ="inline";
    iconPlus[1].style.display ="none";
   
}
function showAns3(){
    answers[2].style.display ="inline";
    removeAns[2].style.display ="inline";
    iconPlus[2].style.display ="none";

}
function showAns4(){
    answers[3].style.display ="inline";
    removeAns[3].style.display ="inline";
    iconPlus[3].style.display ="none";

}


function removeAns1(){
    answers[0].style.display ="none";
    removeAns[0].style.display ="none";
    iconPlus[0].style.display ="inline";


}
function removeAns2(){
    answers[1].style.display ="none";
    removeAns[1].style.display ="none";
    iconPlus[1].style.display ="inline";


}
function removeAns3(){
    answers[2].style.display ="none";
    removeAns[2].style.display ="none";
    iconPlus[2].style.display ="inline";


}
function removeAns4(){
    answers[3].style.display ="none";
    removeAns[3].style.display ="none";
    iconPlus[3].style.display ="inline";



}

function questions1(){
    showAns1();
    console.log(e);

}