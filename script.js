function showMessage() {

    const petals = document.getElementById("petals-transition");

    petals.classList.add("show");

    setTimeout(() => {

        document.getElementById("story").scrollIntoView({
            behavior: "smooth"
        });

    }, 1800);

    setTimeout(() => {

        petals.classList.remove("show");

    }, 2200);

}

function surprise() {

    document.getElementById("secret").innerHTML =
    "❤️ I love you. Thank you for being my favorite person. Happy 5th Monthsary! ❤️";

}
/* ===========================
   LOVE COUNTER
=========================== */

const anniversary = new Date("February 24, 2026 19:00:00");

function updateCounter(){

    const now = new Date();

    const difference = now - anniversary;

    if(difference < 0){

        document.getElementById("counter").innerHTML =
        "Our story hasn't started yet ❤️";

        return;

    }

    const days = Math.floor(difference / (1000*60*60*24));

    const hours = Math.floor((difference%(1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((difference%(1000*60*60))/(1000*60));

    const seconds = Math.floor((difference%(1000*60))/1000);

    document.getElementById("counter").innerHTML =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;

}

updateCounter();

setInterval(updateCounter,1000);
/* ===========================
   OPEN LETTER
=========================== */

function openLetter(){

    document.getElementById("letterContent").classList.toggle("open");

}
/* ===========================
   MUSIC PLAYER
=========================== */

function toggleMusic(){

    const song = document.getElementById("bestPart");

    const btn = document.getElementById("musicBtn");

    if(song.paused){

        song.play();

        btn.innerHTML = "⏸ Pause \"Best Part\"";

    }else{

        song.pause();

        btn.innerHTML = "🎵 Play \"Best Part\"";

    }

}
/* ===========================
   GRAND FINALE
=========================== */

function grandFinale(){

    document.getElementById("finale").classList.add("show");

    // Optional: stop scrolling
    document.body.style.overflow = "hidden";

}
function openGift(){

    const music = document.getElementById("bestPart");

    if(music){

        music.play().catch(()=>{});

    }

    createConfetti();

    document.body.style.overflow="hidden";

    document.getElementById("movieEnding").style.display="flex";

    line = 0;

    showEnding();

}

/* ===========================
      CURSOR HEART EFFECT
=========================== */

document.addEventListener("mousemove", function(e){

    const heart = document.createElement("div");

    heart.className = "cursor-heart";

    heart.innerHTML = "❤";

    heart.style.left = e.clientX + "px";

    heart.style.top = e.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    },1000);

});
/* ===========================
      LIGHTBOX
=========================== */

function openLightbox(img){

    document.getElementById("lightbox").style.display="flex";

    document.getElementById("lightbox-img").src=img.src;

}

function closeLightbox(){

    document.getElementById("lightbox").style.display="none";

}
/* ===========================
      SECRET UNLOCK
=========================== */


function unlockStory(){

    const code =
    document.getElementById("secretCode").value;


    const lock =
    document.getElementById("lockScreen");


    if(code === "022426"){


        document.getElementById("unlockMessage")
        .style.display="block";


        setTimeout(()=>{


            lock.style.transition="2s";

            lock.style.opacity="0";


        },1500);



        setTimeout(()=>{


            lock.style.display="none";


        },3000);



    }else{


        document.getElementById("wrongCode").innerHTML =
        "Wrong code ❤️ Try again";


    }

}
const endingLines = [

"Every story has an ending...",

"But ours doesn't.",

"Because...",

"I'll keep choosing you.",

"Today.",

"Tomorrow.",

"Every single day.",

"❤️",

"Happy 5th Monthsary, My Love.",

"See you on our 6th Monthsary ❤️"

];

function openGift(){

    document.getElementById("movieEnding").style.display="flex";

    showEnding();

}

let line = 0;

function showEnding(){

    const text=document.getElementById("endingText");

    text.style.opacity=0;

    setTimeout(()=>{

        text.innerHTML=endingLines[line];

        text.style.opacity=1;

        line++;

        if(line<endingLines.length){

            setTimeout(showEnding,2500);

        }

    },500);

}
