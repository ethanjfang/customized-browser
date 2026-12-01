console.log("test.js ran");
let bookmarkIndex = 0;
let bookmarksIndividual = [];
const bookmarksTab = document.querySelector(".bookmarks-tab");


async function getBookmarks(){
    const response = await fetch("./bookmarkLinks.json");
    const bookmarks = await response.json();
    for (i = 0 ; i < bookmarks.length ; i ++){
        bookmarksTab.innerHTML +=
        `<div class = "bookmarkInsert"> ${bookmarks[i].name} </div>`;
    }
    bookmarksIndividual = document.querySelectorAll(".bookmarkInsert");
    
    
    bookmarksIndividual[bookmarkIndex].style.animation = 'select-hover 0.3s ease forwards';
    console.log("getbookmarks ran"); //first bookmark automatamically selectoed
    
}


function bookmarkSelected(){
    console.log("fired");
    document.addEventListener('keydown', (event) =>{
    if (event.key === "s"){
        console.log("s pressed");
        bookmarksIndividual[bookmarkIndex].style.animation = 'select-return 0.3s ease forwards';
        if (bookmarkIndex >= bookmarksIndividual.length - 1){
            bookmarkIndex = 0;
            console.log("resetted");
        }
        else {
            bookmarkIndex ++;
            console.log("incremented");
        }
        bookmarksIndividual[bookmarkIndex].style.animation = 'select-hover 0.3s ease forwards';
    }
    });
}

getBookmarks();