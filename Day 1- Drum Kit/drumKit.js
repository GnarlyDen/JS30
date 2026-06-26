//use this query selector because it returns a nodelist
// and nodelists can be iterated over with forEach
const drumBtns = document.querySelectorAll('.drum-kit-btn');

drumBtns.forEach((btn) => {
    const drumBtnName = btn.dataset.btnName;
    const drumAudio = new Audio(`sounds/${drumBtnName}.wav`);

    btn.addEventListener('click', (event) => {
        drumAudio.play();
        flashBtnState(btn);
        drumAudio.currentTime = 0;
    })

    const drumBtnLetter = btn.querySelector('.drum-kit-btn-main-text').innerText;
    document.addEventListener("keydown", (event) => { 
        if ((event.key == drumBtnLetter) || (event.key.toUpperCase() == drumBtnLetter)){
            drumAudio.play();
            flashBtnState(btn);
        }

    })
})

function flashBtnState(drumBtn){
    drumBtn.classList.add('playing');
    console.log(drumBtn);
    setTimeout(() => {
        drumBtn.classList.remove('playing')
    }, 250);
}