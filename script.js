// ==================================================
// GOOGLE SHEETS CONNECTION
// ==================================================

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxEKSq2k-XIw6S3XKn5vy8cl1ASwHHbxKZif3EgyTnK6orgVLmBKtbLU4HUBBPXhfIWMQ/exec";


// ==================================================
// STORE FIRST ANSWERS
// ==================================================
//
// These store ONLY the first answer selected.
// If he chooses A first, then later chooses B,
// the recorded answer remains A.
//

const firstSelections = {
    level1: {},
    level2: {},
    period: {},
    level4: {},
    level5: {}
};


// ==================================================
// WRONG ANSWER MESSAGES - LEVEL 1
// ==================================================

const wrongMessages = [
    "અરે Doctor Saab 😭 થોડું વિચારીએ... ફરી try કરો! 🩺💕",
    "આ જવાબ થોડો off-track ગયો 😭 ચાલો, ફરી એક વાર વિચારીએ!",
    "Doctor mode થોડું ઓછું, boyfriend mode થોડું વધારે! 😂💕",
    "હમ્મ... આ treatment plan approve નથી થયું 😭🩺 ફરી try કરો!",
    "આ વખતે answer થોડો ગડબડ થઈ ગયો 😭 પણ કોઈ વાંધો નહીં, ફરી try કરો! 💕",
    "અરે સાહેબ, relationship નો થોડો common sense પણ વાપરો! 😂💕",
    "આ જવાબ જોઈને OPD પણ થોડી confuse થઈ ગઈ 😂🩺 ફરી પ્રયાસ કરો!",
    "નાનો mistake છે, Doctor Saab 😭❤️ ફરીથી વિચાર કરો!",
    "આ treatment કરતાં થોડું પ્રેમભર્યું treatment જોઈએ 😂💕",
    "ચાલો ચાલો... આ answer ફરીથી check કરીએ, Doctor Saab! 🩺😂"
];


// ==================================================
// WRONG ANSWER MESSAGES - LEVEL 2
// ==================================================

const level2WrongMessages = [
    "અરે અરે... થોડું શાંત થઈને ફરી વિચારીએ? 😂💕",
    "આ સમયે ગુસ્સા સાથે ગુસ્સો નહીં... પ્રેમથી ફરી try કરો! 🥹💕",
    "Doctor Saab, અહીં calm treatment જરૂરી છે! 🩺😂",
    "બન્ને ગુસ્સે થાય તો problem double થઈ જાય ને! 😭😂",
    "હમ્મ... આ answer ને થોડું relationship review જોઈએ! 💕",
    "થોડું સાંભળીએ, થોડું સમજીએ... ફરી એક વાર try કરો! 🥰",
    "ગુસ્સો સામે ગુસ્સો = કોઈને ફાયદો નહીં 😂 ચાલો ફરી વિચારીએ!",
    "આ વખતે heart ને થોડું બોલવા દો, brain ને નહીં! 😂❤️"
];


// ==================================================
// WRONG ANSWER MESSAGES - PERIOD CARE
// ==================================================

const periodWrongMessages = [
    "Babe... આ વખતે થોડું વધારે care જોઈએ હતું 🥹❤️ ફરી try કરો.",
    "Darling, થોડું patience અને થોડું પ્રેમ... ફરી વિચારીએ? 🌹",
    "હમ્મ... period care department આ answer approve નથી કરતું 😂🌹",
    "થોડું comfort, થોડું understanding... ફરી એક વાર try કરો ❤️",
    "Babe, assumption કરતાં પૂછવું વધારે સારું છે 🥰 ફરી try કરો.",
    "આ વખતે answer થોડો off હતો, Darling 😭❤️ ફરી વિચાર.",
    "Care mode ON કરો અને ફરી try કરો 🌹😂",
    "નાનો mistake છે Babe... હવે થોડું sweetly વિચારીએ ❤️"
];


// ==================================================
// WRONG ANSWER MESSAGES - LEVEL 4
// ==================================================

const level4WrongMessages = [
    "Hmm... deep relationship skills માટે થોડું વધુ વિચારવું પડશે 🖤",
    "Babe, અહીં ego નહીં... understanding જોઈએ 🖤",
    "આ વખતે answer થોડો દૂર ગયો 😭 ફરીથી વિચારીએ.",
    "Darling, relationshipમાં assumptions કરતાં communication વધારે કામ આવે છે 🖤",
    "Almost... પણ અહીં થોડું વધુ empathy જોઈએ 🥹",
    "આ answerને થોડું heart-to-heart review જોઈએ 😂🖤",
    "Babe, જીતવું જરૂરી નથી... એકબીજાને સમજવું જરૂરી છે. ફરી try કરો.",
    "થોડું patience, થોડું communication અને ફરી attempt 🖤"
];


// ==================================================
// LEVEL 5 WRONG ANSWER MESSAGES
// ==================================================

const level5WrongMessages = {

    1:
        "Sir... being right doesn't mean you get a 45-minute lecture license. 🩺💀 Listen first. 😂",

    2:
        "“Fine, do whatever you want” is usually not an official permission slip. 😭 Try communicating.",

    3:
        "She said she doesn't want an expensive gift. That doesn't mean you can't make her feel special. 💙",

    4:
        "Busy schedules happen. But the relationship still needs intentional effort. ⏰❤️",

    5:
        "Comfort is not an excuse to stop trying. Love still needs effort even after you've been together for a long time. 💙"
};


// ==================================================
// HIDE ALL SCREENS
// ==================================================

function hideAllScreens() {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });
}


// ==================================================
// START QUIZ
// ==================================================

function startQuiz() {

    hideAllScreens();

    const firstScreen =
        document.getElementById("question-1");

    if (firstScreen) {
        firstScreen.classList.add("active");
    }
}


// ==================================================
// SHOW QUESTION / SCREEN
// ==================================================

function showQuestion(questionNumber) {

    hideAllScreens();

    let screenId;

    if (typeof questionNumber === "number") {
        screenId = `question-${questionNumber}`;
    } else {
        screenId = questionNumber;
    }

    const screen =
        document.getElementById(screenId);

    if (screen) {

        screen.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        console.error(
            "Screen not found:",
            screenId
        );
    }
}


// ==================================================
// SAVE FIRST ANSWER
// ==================================================

function recordFirstAnswer(
    level,
    questionNumber,
    answer
) {

    // Only save the FIRST answer.
    if (
        !firstSelections[level][questionNumber]
    ) {

        firstSelections[level][questionNumber] =
            answer;

    }
}


// ==================================================
// LEVEL 1 ANSWERS
// ==================================================

function checkAnswer(questionNumber, answer) {

    recordFirstAnswer(
        "level1",
        questionNumber,
        answer
    );

    const correctAnswers = {

        1: "A",
        2: "C",
        3: "B",
        4: "B",
        5: "C"

    };

    if (
        correctAnswers[questionNumber] ===
        answer
    ) {

        hideAllScreens();

        const resultScreen =
            document.getElementById(
                `question-${questionNumber}-result`
            );

        if (resultScreen) {

            resultScreen.classList.add("active");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

        return;
    }

    showWrongAnswer("level1");
}


// ==================================================
// LEVEL 2 ANSWERS
// ==================================================

function checkLevel2Answer(
    questionNumber,
    answer
) {

    recordFirstAnswer(
        "level2",
        questionNumber,
        answer
    );

    const correctAnswers = {

        1: "C",
        2: "D",
        3: "A",
        4: "B",
        5: "D"

    };

    if (
        correctAnswers[questionNumber] ===
        answer
    ) {

        hideAllScreens();

        const resultScreen =
            document.getElementById(
                `level2-question-${questionNumber}-result`
            );

        if (resultScreen) {

            resultScreen.classList.add("active");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

        return;
    }

    showWrongAnswer("level2");
}


// ==================================================
// PERIOD CARE ANSWERS
// ==================================================

function checkPeriodAnswer(
    questionNumber,
    answer
) {

    recordFirstAnswer(
        "period",
        questionNumber,
        answer
    );

    const correctAnswers = {

        1: "C",
        2: "B",
        3: "C"

    };

    if (
        correctAnswers[questionNumber] ===
        answer
    ) {

        hideAllScreens();

        const resultScreen =
            document.getElementById(
                `period-question-${questionNumber}-result`
            );

        if (resultScreen) {

            resultScreen.classList.add("active");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

        return;
    }

    showWrongAnswer("period");
}


// ==================================================
// LEVEL 4 ANSWERS
// ==================================================

function checkLevel4Answer(
    questionNumber,
    answer
) {

    recordFirstAnswer(
        "level4",
        questionNumber,
        answer
    );

    const correctAnswers = {

        1: "C",
        2: "C",
        3: "C",
        4: "C",
        5: "C"

    };

    if (
        correctAnswers[questionNumber] ===
        answer
    ) {

        hideAllScreens();

        const resultScreen =
            document.getElementById(
                `level4-question-${questionNumber}-result`
            );

        if (resultScreen) {

            resultScreen.classList.add("active");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

        return;
    }

    showWrongAnswer("level4");
}


// ==================================================
// LEVEL 5 ANSWERS
// ==================================================
//
// Your NEW Level 5 questions:
//
// Q1 = B
// Q2 = D
// Q3 = A
// Q4 = B
// Q5 = D
//
// None of the correct answers are C.
//

const level5CorrectAnswers = {

    1: "B",
    2: "D",
    3: "A",
    4: "B",
    5: "D"

};


function checkLevel5Answer(
    questionNumber,
    selectedAnswer
) {

    // Record FIRST selection only.
    recordFirstAnswer(
        "level5",
        questionNumber,
        selectedAnswer
    );

    if (
        level5CorrectAnswers[questionNumber] ===
        selectedAnswer
    ) {

        hideAllScreens();

        const resultScreen =
            document.getElementById(
                `level5-question-${questionNumber}-result`
            );

        if (resultScreen) {

            resultScreen.classList.add("active");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        } else {

            console.error(
                "Level 5 result screen not found:",
                `level5-question-${questionNumber}-result`
            );
        }

    } else {

        showLevel5WrongAnswer(questionNumber);
    }
}


// ==================================================
// LEVEL 5 WRONG ANSWER POPUP
// ==================================================

function showLevel5WrongAnswer(
    questionNumber
) {

    const message =
        level5WrongMessages[questionNumber] ||
        "Almost! Think about it again, Babe. 💙";

    const messageElement =
        document.getElementById(
            "wrong-message"
        );

    const popup =
        document.getElementById(
            "wrong-popup"
        );

    if (messageElement) {

        messageElement.textContent =
            message;
    }

    if (popup) {

        popup.classList.add("show");
    }
}


// ==================================================
// GENERAL WRONG ANSWER POPUP
// ==================================================

function showWrongAnswer(level) {

    let messages;

    if (level === "level1") {

        messages = wrongMessages;

    } else if (level === "level2") {

        messages = level2WrongMessages;

    } else if (level === "period") {

        messages = periodWrongMessages;

    } else if (level === "level4") {

        messages = level4WrongMessages;

    } else {

        messages = wrongMessages;
    }

    const randomIndex =
        Math.floor(
            Math.random() * messages.length
        );

    const message =
        messages[randomIndex];

    const messageElement =
        document.getElementById(
            "wrong-message"
        );

    const popup =
        document.getElementById(
            "wrong-popup"
        );

    if (messageElement) {

        messageElement.textContent =
            message;
    }

    if (popup) {

        popup.classList.add("show");
    }
}


// ==================================================
// CLOSE WRONG ANSWER POPUP
// ==================================================

function closePopup() {

    const popup =
        document.getElementById(
            "wrong-popup"
        );

    if (popup) {

        popup.classList.remove("show");
    }
}


// ==================================================
// LEVEL 1 COMMENT
// ==================================================

function saveComment() {

    const commentElement =
        document.getElementById(
            "relationship-comment"
        );

    if (!commentElement) {

        console.error(
            "relationship-comment not found."
        );

        return;
    }

    const comment =
        commentElement.value.trim();

    if (comment === "") {

        alert(
            "Baby, કંઈક તો લખો ને! 😂💕"
        );

        return;
    }

    localStorage.setItem(
        "relationshipComment",
        comment
    );

    showQuestion("question-6");
}


// ==================================================
// LEVEL 2 COMMENT
// ==================================================

function saveLevel2Comment() {

    const commentElement =
        document.getElementById(
            "level2-comment-text"
        );

    if (!commentElement) {

        console.error(
            "level2-comment-text not found."
        );

        return;
    }

    const comment =
        commentElement.value.trim();

    if (comment === "") {

        alert(
            "Darling, કંઈક તો લખો ને! 🥹💜"
        );

        return;
    }

    localStorage.setItem(
        "level2Comment",
        comment
    );

    showQuestion("period-intro");
}


// ==================================================
// PERIOD CARE COMMENT
// ==================================================

function savePeriodComment() {

    const commentElement =
        document.getElementById(
            "period-comment-text"
        );

    if (!commentElement) {

        console.error(
            "period-comment-text not found."
        );

        return;
    }

    const comment =
        commentElement.value.trim();

    if (comment === "") {

        alert(
            "Babe, કંઈક sweet તો લખો ને! 🌹❤️"
        );

        return;
    }

    localStorage.setItem(
        "periodComment",
        comment
    );

    showQuestion("level-4-intro");
}


// ==================================================
// LEVEL 4 COMMENT
// ==================================================

function saveLevel4Comment() {

    const commentElement =
        document.getElementById(
            "level4-comment-text"
        );

    if (!commentElement) {

        console.error(
            "level4-comment-text not found."
        );

        return;
    }

    const comment =
        commentElement.value.trim();

    if (comment === "") {

        alert(
            "One honest answer, Babe. 🥹🖤"
        );

        return;
    }

    localStorage.setItem(
        "level4Comment",
        comment
    );

    showQuestion("level5-intro");
}


// ==================================================
// LEVEL 5 COMMENT
// ==================================================

function saveLevel5Comment() {

    const commentElement =
        document.getElementById(
            "level5-comment-text"
        );

    if (!commentElement) {

        console.error(
            "level5-comment-text not found."
        );

        return;
    }

    const comment =
        commentElement.value.trim();

    if (comment === "") {

        alert(
            "Write something from your heart first. 🥹💙"
        );

        return;
    }

    localStorage.setItem(
        "level5Comment",
        comment
    );


    // ==============================================
    // SEND EVERYTHING TO GOOGLE SHEETS
    // ==============================================

    submitQuizToGoogleSheets(comment);


    // Continue normally to your final screen.
    showQuestion("final-screen");
}


// ==================================================
// SUBMIT QUIZ DATA TO GOOGLE SHEETS
// ==================================================

function submitQuizToGoogleSheets(
    finalComment
) {

    const quizData = {

        // ------------------------------------------
        // LEVEL 1
        // ------------------------------------------

        level1: {

            q1:
                firstSelections.level1[1] || "",

            q2:
                firstSelections.level1[2] || "",

            q3:
                firstSelections.level1[3] || "",

            q4:
                firstSelections.level1[4] || "",

            q5:
                firstSelections.level1[5] || ""

        },


        // ------------------------------------------
        // LEVEL 2
        // ------------------------------------------

        level2: {

            q1:
                firstSelections.level2[1] || "",

            q2:
                firstSelections.level2[2] || "",

            q3:
                firstSelections.level2[3] || "",

            q4:
                firstSelections.level2[4] || "",

            q5:
                firstSelections.level2[5] || ""

        },


        // ------------------------------------------
        // PERIOD CARE
        // ------------------------------------------

        period: {

            q1:
                firstSelections.period[1] || "",

            q2:
                firstSelections.period[2] || "",

            q3:
                firstSelections.period[3] || ""

        },


        // ------------------------------------------
        // LEVEL 4
        // ------------------------------------------

        level4: {

            q1:
                firstSelections.level4[1] || "",

            q2:
                firstSelections.level4[2] || "",

            q3:
                firstSelections.level4[3] || "",

            q4:
                firstSelections.level4[4] || "",

            q5:
                firstSelections.level4[5] || ""

        },


        // ------------------------------------------
        // LEVEL 5
        // ------------------------------------------

        level5: {

            q1:
                firstSelections.level5[1] || "",

            q2:
                firstSelections.level5[2] || "",

            q3:
                firstSelections.level5[3] || "",

            q4:
                firstSelections.level5[4] || "",

            q5:
                firstSelections.level5[5] || ""

        },


        // ------------------------------------------
        // COMMENTS
        // ------------------------------------------

        comments: {

            level1:
                localStorage.getItem(
                    "relationshipComment"
                ) || "",

            level2:
                localStorage.getItem(
                    "level2Comment"
                ) || "",

            period:
                localStorage.getItem(
                    "periodComment"
                ) || "",

            level4:
                localStorage.getItem(
                    "level4Comment"
                ) || "",

            level5:
                finalComment || ""

        }

    };


    // ==============================================
    // SEND REQUEST
    // ==============================================

    fetch(
        GOOGLE_SCRIPT_URL,
        {
            method: "POST",

            mode: "no-cors",

            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },

            body: JSON.stringify(quizData)
        }
    )
    .then(() => {

        console.log(
            "💕 Quiz submitted successfully."
        );

    })
    .catch(error => {

        console.error(
            "Quiz submission error:",
            error
        );

    });
}


// ==================================================
// VIEW SAVED ANSWERS IN CONSOLE
// ==================================================

function viewSavedAnswers() {

    console.log(
        "💕 LEVEL 1 FIRST ANSWERS:",
        firstSelections.level1
    );

    console.log(
        "💜 LEVEL 2 FIRST ANSWERS:",
        firstSelections.level2
    );

    console.log(
        "🌹 PERIOD FIRST ANSWERS:",
        firstSelections.period
    );

    console.log(
        "🖤 LEVEL 4 FIRST ANSWERS:",
        firstSelections.level4
    );

    console.log(
        "💙 LEVEL 5 FIRST ANSWERS:",
        firstSelections.level5
    );


    console.log(
        "💕 LEVEL 1 COMMENT:",
        localStorage.getItem(
            "relationshipComment"
        )
    );

    console.log(
        "💜 LEVEL 2 COMMENT:",
        localStorage.getItem(
            "level2Comment"
        )
    );

    console.log(
        "🌹 PERIOD CARE COMMENT:",
        localStorage.getItem(
            "periodComment"
        )
    );

    console.log(
        "🖤 LEVEL 4 COMMENT:",
        localStorage.getItem(
            "level4Comment"
        )
    );

    console.log(
        "💙 LEVEL 5 COMMENT:",
        localStorage.getItem(
            "level5Comment"
        )
    );
}
// ==================================================
// RETAKE TEST
// ==================================================

function retakeTest() {

    // Clear previous answers/comments
    localStorage.removeItem("relationshipComment");
    localStorage.removeItem("level2Comment");
    localStorage.removeItem("periodComment");
    localStorage.removeItem("level4Comment");
    localStorage.removeItem("level5Comment");

    // Go back to welcome page
    hideAllScreens();

    document
        .getElementById("welcome-screen")
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}