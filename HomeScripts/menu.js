const menuFlowerImage = document.querySelector(".menu-flower")
menuFlowerImage.style.animation = 'slide-from-bottom 0.5s ease forwards';

console.log("ran");
const bookmarkButton = document.querySelector(".bookmarks");
const recentsButton = document.querySelector(".recents");
const historyButton = document.querySelector(".history");
const scheduleButton = document.querySelector(".schedule");
const tabButtons = document.querySelectorAll(".perspective-stage p");

function delay(miliseconds){
    return new Promise(function(resolve){
        setTimeout(resolve, miliseconds);
    })
}
async function main(){
    await delay(200);
    for (let i = tabButtons.length - 1; i >= 0; i--){
        tabButtons[i].style.animation = 'fade-in 1s ease forwards';
        tabButtons[i].style.opacity = '1';
        await delay(100);
    }
    let chosenTab = await getTab();
    getSelected(chosenTab);
}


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

function getSelected(mode){ //controller function that calls functions outside of this file
    if (mode === "bookmarks"){
        bookmarkButton.style.animation = 'tab-selected-confirm 1s ease forwards';
        bookmarkSelectOptions(); //scripts in bookmarks.js
    }
    if (mode === "recents"){
        recentsButton.style.animation = 'tab-selected-confirm 1s ease forwards';
        handleRecentsSelected(); //scripts in recent.js
    }
    if (mode === "history"){
        historyButton.style.animation = 'tab-selected-confirm 1s ease forwards';
    }
    if (mode === "schedule"){
        scheduleButton.style.animation = 'tab-selected-confirm 1s ease forwards';
        handleScheduleSelected();
    }
}   

function cancelMenuSelection(){
    if (current === "bookmarks"){
        bookmarkButton.style.animation = 'none';
        console.log("bookmark removed");
    }
    if (current === "recents"){
        recentsButton.style.animation = 'none';
        console.log("recents removed");
    }
    if (current === "history"){
        historyButton.style.animation = 'none';
        console.log("history removed");
    }
    if (current === "schedule"){
        scheduleButton.style.animation = 'none';
        console.log("schedule removed");
    }
}
let mode = 'closed'; //closed|opened|bookmarks|recents|history|schedule
//opening the menu, bookmarks is automatically selected

function getTab(){
    return new Promise((resolve) =>{
        function listener(event){
            if (event.key === 'Tab' && mode === 'closed'){
                event.preventDefault();
                bookmarkButton.style.animation = 'tab-selected-out 0.3s ease forwards';
                current = 'bookmarks'
                mode = 'opened';
            }
            if (mode === 'opened'){
                if (event.key === "s"){
                    const {currentButton, next, nextButton} = getNext(current);
                    currentButton.style.animation = 'none';
                    void currentButton.offsetWidth;
                    currentButton.style.animation = 'tab-selected-return 0.3s ease forwards';
                    // nextButton.style.animation = 'select-hover 0.3s ease forwards';
                    nextButton.style.animation = 'tab-selected-out 0.3s ease forwards';
                    current = next;
                }
                if (event.key === "w"){
                    const {currentButton, previous, previousButton} = getPrevious(current);
                    currentButton.style.animation = 'none';
                    void currentButton.offsetWidth;
                    currentButton.style.animation = 'tab-selected-return 0.3s ease forwards';
                    previousButton.style.animation = 'tab-selected-out 0.3s ease forwards';
                    current = previous;
                }
                //event for spacebar
                if (event.key === " "){
                    document.removeEventListener('keydown', listener);
                    event.preventDefault();
                    console.log(`selected ${current}`);
                    mode = current;
                    resolve(mode);
                }
            }
        }
        document.addEventListener('keydown', listener);
    })
}

//!pressing tab will re-select bookmakrs and leave the previous selected tab hovering
main();