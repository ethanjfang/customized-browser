console.log("test.js ran");
let bookmarkIndex = 0;
let bookmarksIndividual = [];
const bookmarksTab = document.querySelector(".bookmarks-tab");
let bookmarksArray = []; //stores the data in bookmarklinks.json
let urlArray = [];



async function getBookmarks(){
    const response = await fetch("./bookmarkLinks.json");
    bookmarksArray = await response.json();
    for (let i = 0 ; i < bookmarksArray.length ; i ++){
        bookmarksTab.insertAdjacentHTML(
            'beforeend', `<div class = "bookmarkInsert"> ${bookmarksArray[i].name} </div>`
        ); //appends html
    }
    bookmarksIndividual = document.querySelectorAll(".bookmarkInsert");
    
    
    bookmarksIndividual[bookmarkIndex].style.animation = 'select-hover 0.3s ease forwards';
    console.log("getbookmarks ran"); //first bookmark automatamically selectoed
}

//when the user [space] on bookmarks, let it cycle through SELECT and ADD NEW
function tabsTransition(incomingElement, outgoingElement){
    incomingElement.style.animation = 'none';
    outgoingElement.style.animation = 'none';

    void incomingElement.offsetWidth;
    void outgoingElement.offsetWidth;

    incomingElement.style.animation = 'horizontal-select-hover 0.2s ease forwards';
    outgoingElement.style.animation = 'horizontal-select-return 0.2s ease 3.2s forwards';
}

async function tabSelected(mode){
    if (mode === "select"){
        await bookmarkSelectBookmark();
        bookmarkSelectOptions(); //user presses c, the application goes back to bookmark option select
        // await bookmarkSelectBookmark();

    } else if (mode === "add new"){
        bookmarkAddNewBookmark();
    }
}
const bookmarkSelect = document.querySelector(".bookmarks-content-header");
const bookmarkAddNew = document.querySelector(".bookmarks-add-header");
function bookmarkSelectOptions(){
    let mode = "select" // select | add new
    const controller = new AbortController();
    
    bookmarkSelect.style.animation = 'horizontal-select-hover 0.2s ease forwards';
    document.addEventListener('keydown', (event) =>{
        if (event.key === "q" || event.key === "e"){
            if (mode === "select"){
                tabsTransition(bookmarkAddNew, bookmarkSelect);
                mode = "add new";
            }
            else if (mode === "add new"){
                tabsTransition(bookmarkSelect, bookmarkAddNew);
                mode = "select";
            }
        }
        if (event.key === " "){
            bookmarkSelect.style.animation = 'none';
            bookmarkAddNew.style.animation = 'none';
            controller.abort(); //removes listeners in this function until function is called again
            tabSelected(mode);
        }

    }, {signal: controller.signal})
}


function bookmarkSelectBookmark(){
    return new Promise((resolve) =>{
        function handleBookmarkSelection(event){
        if (event.key === "s"){
            console.log("s pressed");
            bookmarksIndividual[bookmarkIndex].style.animation = 'select-return 0.3s ease forwards';
            if (bookmarkIndex >= bookmarksIndividual.length - 1){
                bookmarkIndex = 0;
            }
            else {
                bookmarkIndex ++;
            }
            bookmarksIndividual[bookmarkIndex].style.animation = 'select-hover 0.3s ease forwards';
        }
        if (event.key === "w"){
            console.log("w pressed");
            bookmarksIndividual[bookmarkIndex].style.animation = 'select-return 0.3s ease forwards';
            if (bookmarkIndex <= 0){
                bookmarkIndex = bookmarksIndividual.length - 1;
                console.log("reset 0 to max");
            }
            else {
                bookmarkIndex --;
                console.log("decremented");
            }
            bookmarksIndividual[bookmarkIndex].style.animation = 'select-hover 0.3s ease forwards';
        };

        if (event.key === " "){
            event.preventDefault();
            window.location.assign(bookmarksArray[bookmarkIndex].link); //opens page speicifed by bookmark url
            console.log(bookmarksArray[0].name);
            console.log("hi");
        }
        if (event.key === "c"){
            console.log("c pressed");
            document.removeEventListener('keydown', handleBookmarkSelection);
            resolve();
        }
    }
    document.addEventListener('keydown', handleBookmarkSelection);
    })
}

function bookmarkAddNewBookmark(){ //handle user url suubmit
    const bookmarksAddNewInnerHeader = document.getElementById("bookmarks-add-new-header");
    bookmarksAddNewInnerHeader.style.backgroundColor = 'blue';
    console.log("user chose to add new bookmark");
    const input = document.getElementById('urlInput');
    function collectURL(rawText){
        const url = rawText.trim();
        if (!url){
            console.log("url field empty");
            return;
        }
        urlArray.push(url); //!need something to persist holding these urls
    }
    input.addEventListener('keydown', (event) =>{
        if (event.key == " "){
            console.log(" [space] pressed ");
            collectURL(input.value);
        }
    })
}
getBookmarks();
