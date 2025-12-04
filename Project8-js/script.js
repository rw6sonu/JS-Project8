let countdownInterval;
const targetDate=new Date("Jan 1, 2026 00:00:00").getTime();

function updateCountdown() {
    const now=new Date().getTime();
    const distance=targetDate - now;

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("days").innerText="00";
        document.getElementById("hours").innerText="00";
        document.getElementById("minutes").innerText="00";
        document.getElementById("seconds").innerText="00";
        document.getElementById("quoteBox").innerText="🎉 Time’s up! The event has started!";
        return;
    }

    const days=Math.floor(distance / (1000*60*60*24));
    const hours=Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
    const minutes=Math.floor((distance % (1000*60*60)) / (1000*60));
    const seconds=Math.floor((distance % (1000*60)) / 1000);

    document.getElementById("days").innerText=String(days).padStart(2, '0');
    document.getElementById("hours").innerText=String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText=String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText=String(seconds).padStart(2, '0');
}

document.getElementById("startBtn").onclick=()=> {
    clearInterval(countdownInterval);
    countdownInterval=setInterval(updateCountdown, 1000);
};

document.getElementById("pauseBtn").onclick=()=> {
    clearInterval(countdownInterval);
};

// Quotes
const quotes=[ "Believe you can and you're halfway there.",
"Do something today that your future self will thank you for.",
"Success is not final, failure is not fatal: It is the courage to continue that counts.",
"Dream big and dare to fail.",
"Happiness depends upon ourselves.",
"Push yourself, because no one else is going to do it for you."
];

let quoteIndex=0;
const quoteBox=document.getElementById("quoteBox");

function showQuote(index) {
    quoteBox.innerText=quotes[index];
}

function nextQuote() {
    quoteIndex=(quoteIndex + 1) % quotes.length;
    showQuote(quoteIndex);
}

function prevQuote() {
    quoteIndex=(quoteIndex - 1 + quotes.length) % quotes.length;
    showQuote(quoteIndex);
}

document.getElementById("nextQuote").onclick=nextQuote;
document.getElementById("prevQuote").onclick=prevQuote;

setInterval(nextQuote, 4000);
showQuote(quoteIndex);

// Modal
const modal=document.getElementById("welcomeModal");
const closeModal=document.getElementById("closeModal");

setTimeout(()=> {
        modal.style.display="block";
    }

    , 2000);

closeModal.onclick=()=> {
    modal.style.display="none";
}

;

window.onclick=(event)=> {
    if (event.target==modal) {
        modal.style.display="none";
    }
}