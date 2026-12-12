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

function getSelected(mode){
    if (mode === "bookmarks"){
        //logic for bookmarks tab, probably a separte function is called
        bookmarkSelectOptions(); //scripts in bookmarks.js
    }
    if (mode === "recents"){
        handleRecentsSelected(); //scripts in recent.js
    }
    if (mode === "history"){

    }
    if (mode === "schedule"){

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
        console.log("histoiry removed");
    }
    if (current === "schedule"){
        scheduleButton.style.animation = 'none';
        console.log("schedule removed");
    }
}
let mode = 'closed'; //closed|opened|bookmarks|recents|history|schedule
//opening the menu, bookmarks is automatically selected
document.addEventListener('keydown', (event)=>{
    if (mode === 'closed'){
        if (event.key === 'Tab'){
        event.preventDefault();
        bookmarkButton.style.animation = 'select-hover 0.3s ease forwards';
        current = 'bookmarks'
        mode = 'opened';
        
    }
    
    }
    if (mode === 'opened'){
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
            void currentButton.offsetWidth;
            currentButton.style.animation = 'select-return 0.3s ease forwards';
            previousButton.style.animation = 'select-hover 0.3s ease forwards';
            current = previous;
        }
        //event for spacebar
        if (event.key === " "){
            event.preventDefault();
            console.log(`selected ${current}`);
            cancelMenuSelection();
            mode = current;
            getSelected(mode);

        }
    }
    
    
})  

document.addEventListener('keydown', (event)=>{

})



//!pressing tab will re-select bookmakrs and leave the previous selected tab hovering
