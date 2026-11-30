console.log("ran");
const bookmarkButton = document.querySelector(".bookmarks");
const recentsButton = document.querySelector(".recents");
const historyButton = document.querySelector(".history");
const scheduleButton = document.querySelector(".schedule");


function getNext(current){
    let next = 'recents';
    let nextButton = recentsButton;
    let currentButton = bookmarkButton;
    if (current === 'recents'){
        next = 'history';
        currentButton = recentsButton;
        nextButton = historyButton;
    }
    if (current === 'history'){
        next = 'schedule';
        currentButton = historyButton;
        nextButton = scheduleButton;
    }
    if (current === 'schedule'){
        next = 'bookmarks';
        currentButton = scheduleButton
        nextButton = bookmarkButton;
    }
    return {currentButton, next, nextButton};
}

function getPrevious(current){
    let previous = 'schedule';
    let previousButton = scheduleButton;
    let currentButton = bookmarkButton;
    if (current === 'recents'){
        previous = 'bookmarks';
        currentButton = recentsButton;
        previousButton = bookmarkButton;
    }
    if (current === 'history'){
        previous = 'recents';
        currentButton = historyButton;
        previousButton = recentsButton;
    }
    if (current === 'schedule'){
        previous = 'history';
        currentButton = scheduleButton;
        previousButton = historyButton;
    }
    return {currentButton, previous, previousButton};
}

//opening the menu, bookmarks is automatically selected
document.addEventListener('keydown', (event)=>{
    if (event.key === 'Tab'){
        event.preventDefault();
        bookmarkButton.style.animation = 'select-hover 0.3s ease forwards';
        current = 'bookmarks'
    }
})  

document.addEventListener('keydown', (event)=>{
    if (event.key === "s"){
        const {currentButton, next, nextButton} = getNext(current);
        currentButton.style.animation = 'none';
        void currentButton.offsetWidth;
        currentButton.style.animation = 'select-return 0.3s ease forwards';
        nextButton.style.animation = 'select-hover 0.3s ease forwards';
        current = next;
    }
    if (event.key === "w"){
        const {currentButton, previous, previousButton} = getPrevious(current);
        currentButton.style.animation = 'none';
        void currentButton.offsetWdith;
        currentButton.style.animation = 'select-return 0.3s ease forwards';
        previousButton.style.animation = 'select-hover 0.3s ease forwards';
        current = previous;
    }
})

//!pressing tab will re-select bookmakrs and leave the previous selected tab hovering