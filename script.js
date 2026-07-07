// =====================================
// COMMUNICATIONS CONSOLE
// COMPLETE SCRIPT.JS
// =====================================


// ================================
// ELEMENTS
// ================================

const menu = document.getElementById("menu");

const startButton =
document.getElementById("startButton");

const returnButton =
document.getElementById("returnButton");

const gameConsole =
document.getElementById("console");

const knob =
document.getElementById("knob");

const frequencyText =
document.getElementById("frequency");

const statusText =
document.getElementById("status");

const completeScreen =
document.getElementById("complete");

const signalBars =
document.querySelectorAll(".signalBar");

const redLight =
document.querySelector(".red");

const amberLight =
document.querySelector(".amber");

const greenLight =
document.querySelector(".green");

const canvas =
document.getElementById("wave");

const ctx =
canvas.getContext("2d");



// ================================
// GAME VARIABLES
// ================================


const MIN_FREQ = 875;

const MAX_FREQ = 1080;


let targetFrequency = 0;

let currentFrequency = 0;


let rotation = 0;


let completed = false;



// ================================
// AUDIO
// ================================


let audioContext;

let noiseGain;

let audioStarted = false;



function startAudio(){


if(audioStarted)
return;



audioContext =
new (
window.AudioContext ||
window.webkitAudioContext
);



let buffer =
audioContext.createBuffer(
1,
audioContext.sampleRate * 2,
audioContext.sampleRate
);



let data =
buffer.getChannelData(0);



for(let i=0;i<data.length;i++){

    data[i] =
    Math.random()*2-1;

}



let source =
audioContext.createBufferSource();


source.buffer = buffer;

source.loop = true;



noiseGain =
audioContext.createGain();


noiseGain.gain.value = 0.05;



source.connect(noiseGain);

noiseGain.connect(
audioContext.destination
);



source.start();


audioStarted = true;


}



// ================================
// START SABOTAGE
// ================================


startButton.onclick = function(){


menu.style.display = "none";


gameConsole.style.display = "flex";


newGame();


startAudio();


};

// ================================
// RETURN TO MENU
// ================================


returnButton.onclick = function(){


    gameConsole.style.display =
    "none";


    menu.style.display =
    "block";


    returnButton.style.display =
    "none";


    completed = false;


    completeScreen.style.display =
    "none";


    statusText.innerHTML =
    "SEARCHING...";


};

// ================================
// CREATE NEW GAME
// ================================


function newGame(){


completed = false;


completeScreen.style.display =
"none";



targetFrequency =
Math.floor(
Math.random() *
(MAX_FREQ - MIN_FREQ)
)
+
MIN_FREQ;



currentFrequency =
Math.floor(
Math.random() *
(MAX_FREQ - MIN_FREQ)
)
+
MIN_FREQ;



rotation = 0;


knob.style.transform =
"rotate(0deg)";



update();


}




// ================================
// UPDATE EVERYTHING
// ================================


function update(){


frequencyText.innerHTML =

(currentFrequency / 10)
.toFixed(1)
+
" MHz";



let difference =
Math.abs(
currentFrequency -
targetFrequency
);



let strength =
Math.max(
0,
100 - difference * 2
);



// SIGNAL BARS

signalBars.forEach(
(bar,index)=>{


if(
strength >
(index+1)*12
){


bar.style.background =
"#55ff99";


bar.style.boxShadow =
"0 0 15px #55ff99";


}

else{


bar.style.background =
"#193322";


bar.style.boxShadow =
"none";


}


});





// STATUS TEXT


if(strength < 30){

statusText.innerHTML =
"NO SIGNAL";

}

else if(strength < 70){

statusText.innerHTML =
"SEARCHING";

}

else if(strength < 95){

statusText.innerHTML =
"LOCKING";

}

else{

statusText.innerHTML =
"ALMOST CONNECTED";

}





// STATIC VOLUME


if(noiseGain){

noiseGain.gain.value =
(100-strength)/700;

}




updateLights(strength);



if(difference <= 1){

completeTask();

}



}




// ================================
// LIGHT SYSTEM
// ================================


function updateLights(strength){


redLight.style.background =
"#222";

amberLight.style.background =
"#222";

greenLight.style.background =
"#222";



if(completed){


greenLight.style.background =
"#55ff55";


greenLight.style.boxShadow =
"0 0 25px #55ff55";


return;

}




if(strength < 40){


redLight.style.background =
"red";


redLight.style.boxShadow =
"0 0 25px red";


}


else if(strength < 85){


amberLight.style.background =
"orange";


amberLight.style.boxShadow =
"0 0 25px orange";


}


else{


greenLight.style.background =
"#55ff55";


greenLight.style.boxShadow =
"0 0 25px #55ff55";


}


}




// ================================
// KNOB CONTROL
// ================================


let dragging = false;

let lastY = 0;



knob.addEventListener(
"mousedown",
function(e){


dragging = true;

lastY = e.clientY;


});




document.addEventListener(
"mousemove",
function(e){


if(!dragging || completed)
return;



let movement =
lastY - e.clientY;



rotation += movement;



rotation =
Math.max(
-140,
Math.min(
140,
rotation
)
);



knob.style.transform =
"rotate("
+
rotation
+
"deg)";



currentFrequency =

Math.floor(

MIN_FREQ +

((rotation+140)/280)

*
(MAX_FREQ-MIN_FREQ)

);



update();



lastY = e.clientY;


});




document.addEventListener(
"mouseup",
function(){

dragging = false;

});





// ================================
// COMPLETE TASK
// ================================


function completeTask(){


if(completed)
return;



completed = true;



statusText.innerHTML =
"COMMUNICATIONS RESTORED";



completeScreen.style.display =
"block";


returnButton.style.display =
"block";


updateLights(100);



}




// ================================
// WAVEFORM
// ================================


function resizeCanvas(){


canvas.width =
canvas.clientWidth;


canvas.height =
canvas.clientHeight;


}


resizeCanvas();


window.onresize =
resizeCanvas;




function drawWave(){


ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



ctx.beginPath();



let difference =
Math.abs(
currentFrequency -
targetFrequency
);



let signal =
Math.max(
0,
100-difference*2
);



for(
let x=0;
x<canvas.width;
x++
){


let wave;



if(signal > 80){


wave =
Math.sin(x*0.1)
*
20;


}

else{


wave =
(Math.random()-0.5)
*
80;


}



let y =
canvas.height/2 + wave;



if(x===0){

ctx.moveTo(x,y);

}

else{

ctx.lineTo(x,y);

}


}




ctx.strokeStyle =
signal > 80
?
"#55ff99"
:
"#ff4444";



ctx.lineWidth = 3;


ctx.stroke();



requestAnimationFrame(
drawWave
);


}



drawWave();