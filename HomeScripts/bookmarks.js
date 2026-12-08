let bookmarkIndex = 0;
let bookmarksIndividual = [];
const bookmarksList = document.querySelector(".bookmarks-list");
let bookmarksArray = []; //stores the data in bookmarklinks.json
let urlArray = [];

const STORAGE_KEY = "bookmarks";
function saveBookmarks(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarksArray));
}

async function loadBookmarks(){
    try{
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved){
            return JSON.parse(saved);
        }
    } catch (e){
            console.error("couldnt read saved bookmarks", e);
        }
    //first visit    
    try{
        const response = await fetch("./bookmarkLinks.json");
        return await response.json();
    } catch (e){
        return [];
    }
}

async function getBookmarks(){
    bookmarksArray = await loadBookmarks();
    saveBookmarks();
    renderBookmarks();
}

function getNextId(){
    return bookmarksArray.length === 0 ? 0 : bookmarksArray.length + 1;
}

async function renderBookmarks(){
    bookmarksList.replaceChildren(); //clears old bookmarksList div
    for (const bookmark of bookmarksArray){
        const div = document.createElement("div");
        div.className = "bookmarkInsert";
        div.dataset.id = bookmark.id;
        div.textContent = bookmark.name;
        bookmarksList.appendChild(div);
    }
    bookmarksIndividual = document.querySelectorAll(".bookmarkInsert");

    if (bookmarksIndividual.length > 0){
        bookmarksIndividual[bookmarkIndex].style.animation = 'select-hover 0.3s ease forwards';
    }
}
//addBookmark appends to bookmarksArray
function addBookmark(name, link){
    
    bookmarksArray.push({ id: getNextId(), name: name.trim(), link: link.trim() });
    saveBookmarks();
    renderBookmarks();
}
function deleteBookmark(id){

}


//!DEBUG: localStorage.removeItem("bookmarks") to clear bookmarksList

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
        await bookmarkAddNewBookmark();
        bookmarkSelectOptions();
    } else if (mode === "delete"){
        console.log("pressed delete");
        await deleteBookmark();
        bookmarkSelectOptions();
    }
}
const bookmarkSelect = document.querySelector(".bookmarks-content-header");
const bookmarkAddNew = document.querySelector(".bookmarks-add-header");
const bookmarkDeleteHeader = document.querySelector(".bookmarks-delete-header");
function bookmarkSelectOptions(){
    let mode = "select" // select | add new | delete
    const controller = new AbortController();
    const bookmarkHeaders = document.querySelectorAll(".bookmarks-header p") //addresses all p divs under bookmarks-header
    bookmarkSelect.style.animation = 'horizontal-select-hover 0.2s ease forwards';
    document.addEventListener('keydown', (event) =>{
        if (event.key === "q"){
            if (mode === "select"){
                tabsTransition(bookmarkDeleteHeader, bookmarkSelect);
                mode = "delete";
            }
            else if (mode === "delete"){
                tabsTransition(bookmarkAddNew, bookmarkDeleteHeader);
                mode = "add new";
            }
            else if (mode === "add new"){
                tabsTransition(bookmarkSelect, bookmarkAddNew);
                mode = "select";
            }
        }
        else if (event.key === "e"){
            if (mode === "select"){
                tabsTransition(bookmarkAddNew, bookmarkSelect);
                mode = "add new";
            }
            else if (mode === "add new"){
                tabsTransition(bookmarkDeleteHeader, bookmarkAddNew);
                mode = "delete";
            }
            else if (mode === "delete"){
                tabsTransition(bookmarkSelect, bookmarkDeleteHeader);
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
    const nameInput = document.getElementById("nameInput")
    const urlInput = document.getElementById('urlInput');
    function trySubmitBookmark(){
        const name = nameInput.value.trim();
        const link = urlInput.value.trim();

        if (!name || !link){
            console.log("Need both fields submitted");
            return false;
        }
        if (!/^https?:\/\//i.test(link)) {
            console.error("Link must start with http:// or https://");
            return;
        }
        addBookmark(name, link);
        nameInput.value = "";
        urlInput.value = "";
        return true;
    }

    return new Promise ((resolve) => {
        function handleAddNew(event){
            if (event.key === " "){
                event.preventDefault();
                console.log("[space] pressed");
                trySubmitBookmark()

                console.log("hi");
            }
            if (event.key === "c"){
                console.log("c pressed");
                document.removeEventListener('keydown', handleAddNew);
                resolve();
            }
        }
        document.addEventListener('keydown', handleAddNew);
    })
    
}
getBookmarks();
