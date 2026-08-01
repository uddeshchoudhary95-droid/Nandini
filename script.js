// ---------- ELEMENTS ----------
const pages = [
    document.getElementById("page1"),
    document.getElementById("page2"),
    document.getElementById("page3"),
    document.getElementById("page4"),
    document.getElementById("page5"),
    document.getElementById("page6"),
    document.getElementById("page7"),
    document.getElementById("page8")
];

const startBtn = document.getElementById("startBtn");
const progressBar = document.getElementById("progressBar");
const music = document.getElementById("bgMusic");

const funnyMessages = [
    "😂 Nice try!",
    "🥺 Wrong answer!",
    "😏 Catch me first!",
    "🤭 Nope!",
    "❤️ That's not the answer!",
    "🤣 You almost got me!",
    "🥹 Try again!",
    "💗 Uddesh is waiting..."
];

let funnyIndex = 0;
let currentQuestion = 1;

// ---------- START ----------
startBtn.onclick = () => {

    pages[0].classList.add("hidden");
    pages[1].classList.remove("hidden");

    progressBar.style.width = "15%";

    music.play().catch(() => {});

    setupQuestion(2);

};

// ---------- SETUP ----------
function setupQuestion(pageNumber){

    const page = document.getElementById("page"+pageNumber);

    const correctButtons = page.querySelectorAll(".correct");
    const escapeButton = page.querySelector(".escape");
    const msg = page.querySelector(".msg");

    // YES / Correct buttons
    correctButtons.forEach(btn=>{

        btn.onclick = ()=>{

            nextPage(pageNumber);

        };

    });

    // Escape Button
    if(escapeButton){

        escapeButton.addEventListener("mouseenter",()=>{

            moveEscapeButton(escapeButton,msg);

        });

        escapeButton.addEventListener("touchstart",(e)=>{

            e.preventDefault();

            moveEscapeButton(escapeButton,msg);

        });

    }

}

// ---------- ESCAPE ----------
function moveEscapeButton(btn,msg){

    const x=Math.random()*(window.innerWidth-170);

    const y=Math.random()*(window.innerHeight-90);

    btn.style.position="fixed";
    btn.style.left=x+"px";
    btn.style.top=y+"px";

    if(msg){

        msg.innerHTML=funnyMessages[funnyIndex%funnyMessages.length];

    }

    funnyIndex++;

}
// ---------- NEXT PAGE ----------
function nextPage(pageNumber){

    pages[pageNumber-1].classList.add("hidden");

    // Last question goes to final page
    if(pageNumber==7){

        pages[7].classList.remove("hidden");

        progressBar.style.width="100%";

        startHearts();

        return;
    }

    // Show next page
    pages[pageNumber].classList.remove("hidden");

    currentQuestion++;

    // Progress
    switch(pageNumber){

        case 2:
            progressBar.style.width="30%";
            setupQuestion(3);
        break;

        case 3:
            progressBar.style.width="45%";
            setupQuestion(4);
        break;

        case 4:
            progressBar.style.width="60%";
            setupQuestion(5);
        break;

        case 5:
            progressBar.style.width="75%";
            setupQuestion(6);
        break;

        case 6:
            progressBar.style.width="90%";
            setupQuestion(7);
        break;

    }

}

// ---------- QUESTION 5 ----------
// Movie OR Long Drive
const q5 = document.getElementById("page6");

const q5Buttons = q5.querySelectorAll(".correct");

q5Buttons.forEach(btn=>{

    btn.onclick=()=>{

        nextPage(6);

    };

});

// ---------- FINAL PAGE ----------
const photo=document.getElementById("photo");

photo.style.opacity="0";

setTimeout(()=>{

    photo.style.transition="1.5s";

},100);

function showPhoto(){

    photo.style.opacity="1";

}

// Show photo when final page opens
const oldNextPage=nextPage;

nextPage=function(pageNumber){

    oldNextPage(pageNumber);

    if(pageNumber==7){

        setTimeout(showPhoto,800);

    }

}
// ===============================
// PART 3 - Hearts + Confetti
// ===============================

function startHearts(){

    const hearts=document.getElementById("hearts");

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML=Math.random()>0.5?"❤️":"💖";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        hearts.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    },250);

}


// ===============================
// Confetti
// ===============================

function startConfetti(){

    for(let i=0;i<150;i++){

        const piece=document.createElement("div");

        piece.style.position="fixed";

        piece.style.width="10px";
        piece.style.height="10px";

        piece.style.borderRadius="50%";

        const colors=[
            "#ff4d6d",
            "#ffbe0b",
            "#3a86ff",
            "#06d6a0",
            "#ffffff",
            "#ff66c4"
        ];

        piece.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        piece.style.left=Math.random()*100+"vw";

        piece.style.top="-20px";

        piece.style.transition="5s linear";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.style.transform=
            `translateY(${window.innerHeight+100}px)
             rotate(${Math.random()*720}deg)`;

        },50);

        setTimeout(()=>{

            piece.remove();

        },5200);

    }

}


// ===============================
// Final Surprise
// ===============================

const originalNextPage=nextPage;

nextPage=function(pageNumber){

    originalNextPage(pageNumber);

    if(pageNumber==7){

        startConfetti();

        startHearts();

        const letter=document.getElementById("letter");

        letter.style.opacity="0";

        letter.style.transform="translateY(40px)";

        letter.style.transition="1.2s";

        setTimeout(()=>{

            letter.style.opacity="1";

            letter.style.transform="translateY(0px)";

        },1000);

    }

};


// ===============================
// Ending Message
// ===============================

setTimeout(()=>{

    if(document.getElementById("page8").classList.contains("hidden"))
        return;

    const end=document.createElement("h2");

    end.innerHTML="💗 Thank you for playing, My Kuchu Puchu 💗";

    end.style.color="white";

    end.style.marginTop="25px";

    document.getElementById("page8").appendChild(end);

},5000);