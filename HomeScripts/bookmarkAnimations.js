//intended to run when bookmarks tab selected

const rectangleFront = document.getElementById("bookmarks-rectangle");
const rectangleBack = document.getElementById("bookmarks-background-rectangle");
function handleBookmarkBackgroundAnimations(){
    console.log("hi");
    //let background load then show the options
    rectangleFront.classList.add("open");
    rectangleBack.classList.add("open");

    rectangleFront.style.animation = "none";
    rectangleBack.style.eanimation = "none";

    rectangleFront.offsetHeight;

    rectangleFront.style.animation = '1s bookmarks-background-animation ease forwards';
    rectangleBack.style.animation = 'bookmarks-background-animation 0.5s ease forwards';
}