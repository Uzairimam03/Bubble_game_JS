
var timer = 60;
var score = 0;
var hitRn = 0;

function increaseScore(){
    score += 10;
    document.querySelector('#scoreVal').textContent = score;
}

function getNewHit(){
   hitRn =   Math.floor(Math.random()*10);
   document.querySelector("#hitVal").textContent = hitRn;
}

function makeBubble() {
    var clutter = "";

    for (var i = 1; i < 169; i++) {
        var rn = Math.floor(Math.random() * 10);
        clutter += `<div class="bubble" id="bubble">${rn}</div>`;
        
    }
    document.querySelector('#pbtm').innerHTML = clutter;
}


function runTimer() {
   var timerInterval =  setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector('#timerVal').textContent = timer;
        } else {
            clearInterval(timerInterval);
            document.querySelector('#pbtm').innerHTML = `<h2>  Game Over  <br> Your score is ${score} </br> </h2>`
           
            
        }

    }, 1000)

}



const btn =document.querySelector("#pbtm")
btn.addEventListener("click", function(details){
    var clickedNum = Number(details.target.textContent);
    if(clickedNum === hitRn){
        increaseScore();
        makeBubble();
        getNewHit();
    } else {
        details.target.classList.toggle("click")
    }

   
  


});

runTimer();
makeBubble();
getNewHit();


