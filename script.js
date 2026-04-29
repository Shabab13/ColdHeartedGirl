const lyrics = [
    { speaker: 'boy', text: "Cold-hearted girl, don't hurt me like this anymore" },
    { speaker: 'boy', text: "I'm waiting by, waiting by your outside door" },
    { speaker: 'girl', text: "You gotta go away, go away, go away" },
    { speaker: 'girl', text: "You gotta go away, go away, go away" },
    { speaker: 'girl', text: "I don't wanna see you anymore" },
    { speaker: 'boy', text: "I'm just a boy, I don't know anything" },
    { speaker: 'girl', text: "I'm just a girl, who's tired of putting up with you" },
    { speaker: 'boy', text: "Oh baby, baby, please, don't tell me this is the end" },
    { speaker: 'girl', text: "You gotta go away, go away, go away" },
    { speaker: 'girl', text: "You gotta go away, go away, go away" },
    { speaker: 'girl', text: "I don't wanna see you anymore" },
    { speaker: 'end' }
];

let currentIndex = -1;

// DOM Elements
const centerStage = document.getElementById('center-stage');
const mainTitle = document.getElementById('main-title');
const mainSubtitle = document.getElementById('main-subtitle');
const finalHeart = document.getElementById('final-heart');

const boyArea = document.getElementById('boy-area');
const girlArea = document.getElementById('girl-area');

const boyBubble = document.getElementById('boy-bubble');
const girlBubble = document.getElementById('girl-bubble');

const instruction = document.getElementById('instruction');

document.body.addEventListener('click', () => {
    if (currentIndex >= lyrics.length - 1) return; // Reached the end

    if (currentIndex === -1) {
        // First click: hide start screen, show characters
        centerStage.classList.add('hidden');
        setTimeout(() => {
            boyArea.classList.remove('hidden');
            girlArea.classList.remove('hidden');
            mainTitle.style.display = 'none';
            mainSubtitle.style.display = 'none';
            advanceLyric();
        }, 500); // Wait for fade out
    } else {
        advanceLyric();
    }
});

function advanceLyric() {
    currentIndex++;
    const current = lyrics[currentIndex];

    if (current.speaker === 'boy') {
        girlBubble.classList.remove('active');

        setTimeout(() => {
            boyBubble.textContent = current.text;
            boyBubble.classList.add('active');
        }, 300);

        // Emphasize speaker
        boyArea.style.opacity = '1';
        boyArea.style.transform = 'scale(1.05)';
        girlArea.style.opacity = '0.6';
        girlArea.style.transform = 'scale(0.95)';

    } else if (current.speaker === 'girl') {
        boyBubble.classList.remove('active');

        setTimeout(() => {
            girlBubble.textContent = current.text;
            girlBubble.classList.add('active');
        }, 300);

        // Emphasize speaker
        girlArea.style.opacity = '1';
        girlArea.style.transform = 'scale(1.05)';
        boyArea.style.opacity = '0.6';
        boyArea.style.transform = 'scale(0.95)';

    } else if (current.speaker === 'end') {
        boyBubble.classList.remove('active');
        girlBubble.classList.remove('active');
        boyArea.style.opacity = '0.3';
        girlArea.style.opacity = '0.3';
        boyArea.style.transform = 'scale(0.9)';
        girlArea.style.transform = 'scale(0.9)';

        setTimeout(() => {
            centerStage.classList.remove('hidden');
            finalHeart.classList.remove('hidden');
            instruction.textContent = "I am sorry ☹️";
        }, 800);
    }
}
