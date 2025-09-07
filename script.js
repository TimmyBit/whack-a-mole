const start = document.querySelector('#start');
const holes = document.querySelectorAll('.hole');
const randomIndex = Math.floor(Math.random() * holes.length);
const randomHole = holes[randomIndex];
const timer = document.querySelector('#timer');
const seconds = document.querySelector('#timer span');
const score = document.querySelector('#score');
const scoreText = document.querySelector('#score-text')
const scoreCount = document.querySelector('#score-count');
const mole = document.querySelector('.mole')

const createMole = () => {
    start.classList.add('hidden')
    count = 0;
    seconds.innerText = '20'
    scoreCount.innerText = '0'
    scoreText.innerText = 'Score:'

    let time = 20;
    const countDown = setInterval(() => {
        time--;
        seconds.innerText = time;
         
        if (time === 0) {
            clearInterval(appearMole);
            clearInterval(countDown);
            start.classList.remove('hidden')
            start.innerText = 'Again?'
            scoreText.innerText = 'Final Score:'
        }
    }, 1000)

    const appearMole = setInterval(() => {
        const holes = document.querySelectorAll('.hole');
        const randomIndex = Math.floor(Math.random() * holes.length)
        const randomHole = holes[randomIndex];

        randomHole.classList.add('mole')

        setTimeout(() => {
            randomHole.classList.remove('mole')
        }, 500)
    }, 500)

    score.classList.remove('hidden')
    timer.classList.remove('hidden')
}

let count = 0;
const holeBoard = document.querySelector('.holes')

const addScore = () => {
    count++;
    scoreCount.textContent = count;
}

holeBoard.addEventListener('click', (e) => {
    if (e.target.classList.contains('mole')) {
        addScore()
        e.target.classList.remove('mole')
    }
})
start.addEventListener('click', createMole)