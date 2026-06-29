// ================================
// DATE WEBSITE
// by Siri 💖
// ================================

const app = document.body;

const datePlan = {
    date: "",
    time: "",
    food: []
};

// Start the app
showScene1();


// ----------------------------
// Scene 1
// ----------------------------

function showScene1() {

    app.innerHTML = `

    <div class="container hero">

        <div class="floatingHeart h1">♡</div>
        <div class="floatingHeart h2">♡</div>
        <div class="floatingHeart h3">♡</div>

        <div class="heroLogo">

            💗

        </div>

        <p class="heroTag">

            I made something just for you...

        </p>

        <h1>

            Will you go on
            <br>
            a date with me?

        </h1>

        <p class="heroSub">

            It only took one question...
            <br>
            but an entire website to ask it.

        </p>

        <div class="progressDots">

            <span class="active"></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>

        </div>

        <div class="buttons">

            <button id="yesBtn">

                YES 💕

            </button>

            <button id="noBtn">

                NO 🤍

            </button>

        </div>

    </div>

    `;

    const yesBtn=document.getElementById("yesBtn");
    const noBtn=document.getElementById("noBtn");

    noBtn.addEventListener("mouseover",moveNoButton);

    // Mobile support
    noBtn.addEventListener("touchstart",(e)=>{

        e.preventDefault();

        moveNoButton();

    });

    noBtn.addEventListener("click",(e)=>{

        e.preventDefault();

        moveNoButton();

    });

    yesBtn.addEventListener("click",showScene2);

}
function moveNoButton(){

    const btn = document.getElementById("noBtn");

    const padding = 30;

    const x = Math.random() * (window.innerWidth - btn.offsetWidth - padding * 2) + padding;

    const y = Math.random() * (window.innerHeight - btn.offsetHeight - padding * 2) + padding;

    btn.style.position = "fixed";
    btn.style.left = x + "px";
    btn.style.top = y + "px";

}
// ----------------------------
// Scene 2
// ----------------------------

function showScene2() {

    confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.6 },
        colors: [
            "#ff6fa5",
            "#ffd166",
            "#ffffff",
            "#cdb4ff"
        ]
    });

    app.innerHTML = `

    <div class="scene2">

        <div class="confetti"></div>

        <div class="floatingHeart h1">♡</div>
        <div class="floatingHeart h2">♡</div>
        <div class="floatingHeart h3">♡</div>

        <div class="topHeart">💗</div>

        <h2>Plot twist...</h2>

        <p>You actually clicked <b>YES</b>. 😂</p>

        <p>
            I had an entire speech ready
            if you clicked NO.
        </p>

        <p>
            Guess I won't be needing it anymore. 😌
        </p>

        <button id="nextBtn">

            Let's plan this date →

        </button>

    </div>

    `;

    document
        .getElementById("nextBtn")
        .addEventListener("click", showScene3);

}

// ----------------------------
// Scene 3
// ----------------------------
function showScene3() {

    app.innerHTML = `

    <div class="scene3">

        <div class="floatingHeart h1">♡</div>
        <div class="floatingHeart h2">♡</div>
        <div class="floatingHeart h3">♡</div>

        <div class="calendarLogo">
            💗
        </div>

        <h2>When are you free?</h2>

        <p class="subtitle">
            Choose a day and let's make it special ✨
        </p>

        <div class="calendarCard">

            <div class="cardHeader">

                <div class="cardIcon">📅</div>

                <div>

                    <h3>Select a Date</h3>

                    <small>One tap closer to our date 💖</small>

                </div>

            </div>

            <div class="line"></div>

            <input
                type="date"
                id="datePicker"
            >

        </div>

        <p class="cuteText">
            💕 Can't wait for our day!
        </p>

        <button id="continueBtn">
            Continue →
        </button>

    </div>

    `;

    const picker = document.getElementById("datePicker");

    picker.min = new Date().toISOString().split("T")[0];

    document
        .getElementById("continueBtn")
        .addEventListener("click", () => {

            if (picker.value === "") {

                alert("Choose a date 😊");

                return;

            }

            datePlan.date = picker.value;

            showScene4();

        });

}
// ----------------------------
// Scene 3
// ----------------------------


// ----------------------------
// Scene 4
// ----------------------------

function showScene4() {

    app.innerHTML = `

    <div class="scene3">

        <div class="floatingHeart h1">♡</div>
        <div class="floatingHeart h2">♡</div>
        <div class="floatingHeart h3">♡</div>

        <div class="calendarLogo">
            ⏰
        </div>

        <h2>What time should I get ready?</h2>

        <p class="subtitle">
            Pick the perfect time for our date ✨
        </p>

        <div class="timeGrid">

            <div class="timeCard" data-time="9:00 AM">
                <span class="emoji">☀️</span>
                <h3>Morning</h3>
                <small>9:00 AM</small>
            </div>

            <div class="timeCard" data-time="2:00 PM">
                <span class="emoji">🌤️</span>
                <h3>Afternoon</h3>
                <small>2:00 PM</small>
            </div>

            <div class="timeCard" data-time="5:30 PM">
                <span class="emoji">🌇</span>
                <h3>Golden Hour</h3>
                <small>5:30 PM</small>
            </div>

            <div class="timeCard" data-time="7:30 PM">
                <span class="emoji">🌙</span>
                <h3>Evening</h3>
                <small>7:30 PM</small>
            </div>

        </div>

        <button id="continueBtn">

            Continue →

        </button>

    </div>

    `;

    const cards = document.querySelectorAll(".timeCard");

    cards.forEach(card => {

        card.addEventListener("click", () => {

            cards.forEach(c => c.classList.remove("selectedTime"));

            card.classList.add("selectedTime");

            datePlan.time = card.dataset.time;

        });

    });

    document.getElementById("continueBtn").addEventListener("click", () => {

        if (datePlan.time === "") {

            alert("Choose a time 😊");

            return;

        }

        showScene5();

    });

}
// ----------------------------
// Scene 5
// ----------------------------


function showScene5() {

    app.innerHTML = `

    <div class="scene3">

        <div class="floatingHeart h1">♡</div>
        <div class="floatingHeart h2">♡</div>
        <div class="floatingHeart h3">♡</div>

        <div class="calendarLogo">
            ✨
        </div>

        <h2>Choose Our Vibe</h2>

        <p class="subtitle">
            Pick the date that feels most like us 🤍
        </p>

        <div class="vibeGrid">

            <div class="vibeCard" data-vibe="☕ Cozy Café">

                <span class="emoji">☕</span>

                <h3>Cozy Café</h3>

                <small>Good coffee & better conversations.</small>

            </div>

            <div class="vibeCard" data-vibe="🌇 Sunset Walk">

                <span class="emoji">🌇</span>

                <h3>Sunset Walk</h3>

                <small>Golden hour with you.</small>

            </div>

            <div class="vibeCard" data-vibe="🍽️ Fine Dining">

                <span class="emoji">🍽️</span>

                <h3>Fine Dining</h3>

                <small>Dress up and make memories.</small>

            </div>
            <div class="vibeCard" data-vibe="🍷 Wine Tasting">

    <span class="emoji">🍷</span>

    <h3>Wine Tasting</h3>

    <small>Because every great story starts with a toast.</small>

</div>

            <div class="vibeCard" data-vibe="🎬 Movie Night">

                <span class="emoji">🎬</span>

                <h3>Movie Night</h3>

                <small>Popcorn, laughs & cuddles.</small>

            </div>

            <div class="vibeCard" data-vibe="🍰 Dessert Date">

                <span class="emoji">🍰</span>

                <h3>Dessert Date</h3>

                <small>Life's sweeter together.</small>

            </div>

            <div class="vibeCard" data-vibe="🧺 Picnic">

                <span class="emoji">🧺</span>

                <h3>Picnic</h3>

                <small>Fresh air & cozy moments.</small>

            </div>
            <div class="vibeCard" data-vibe="🎡 Carnival Night">

    <span class="emoji">🎡</span>

    <h3>Carnival Night</h3>

    <small>Cotton candy, lights & endless laughter.</small>

</div>

        </div>

        <button id="continueBtn">

            Create My Date Pass →

        </button>

    </div>

    `;

    const cards = document.querySelectorAll(".vibeCard");

    cards.forEach(card => {

        card.addEventListener("click", () => {

            cards.forEach(c => c.classList.remove("selectedVibe"));

            card.classList.add("selectedVibe");

            datePlan.food = card.dataset.vibe;

        });

    });

    document.getElementById("continueBtn").addEventListener("click", () => {

        if (datePlan.food === "") {

            alert("Choose a vibe first 🤍");

            return;

        }

        showFinalPage();

    });

}
// ----------------------------
// Final Page
// ----------------------------

function showFinalPage(){

app.innerHTML = `

<div class="scene3">

    <div class="ticket">

        <div class="ticketTop">

            🎟️ DATE PASS
            <p class="ticketSub">
Reserved especially for you 🤍
</p>

        </div>

        <div class="ticketBody">

            <div class="ticketItem">

                <span>📅 Date</span>

                ${new Date(datePlan.date).toLocaleDateString('en-GB',{
day:'numeric',
month:'long',
year:'numeric'
})}

            </div>

            <div class="divider"></div>

            <div class="ticketItem">

                <span>⏰ Time</span>

                <strong>${datePlan.time}</strong>

            </div>

            <div class="divider"></div>

            <div class="ticketItem">

                <span>🍽️ Plan</span>

                <strong>
${datePlan.food}
</strong>

            </div>

        </div>

    </div>

    <h2 class="missionTitle">

       Application Approved 🤍

    </h2>

    <div class="approvalBox">

    <div class="approvedStamp">

        ✓ APPROVED

    </div>

    <p>

        Your date application has been accepted.

    </p>

    <p>

        Most people would've sent a text.

        <br><br>

        I wanted to make something

        a little more memorable.

    </p>

    <p>

        Hope this made you smile. 🤍

    </p>

    <p>
    Now all that's left     

is you showing up. 🤍

        See you soon. :)

    </p>

</div>

    <p class="signature">

        — Siri 💖

    </p>

</div>

`;

confetti({

particleCount:250,

spread:120,

origin:{y:.6}

});

}