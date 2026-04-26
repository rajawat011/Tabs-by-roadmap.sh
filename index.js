
const tabText = document.getElementById("tab-text")

document.body.addEventListener("click", function(e) {

    let element = e.target.id
   
    if(element === "first-tab" ) {
        tabText.innerText = "First Tab content is here!"

    } else if ( element === "second-tab") {
        tabText.innerText = "Second Tab content is here!"

    } else if ( element === "third-tab") {
        tabText.innerText = "Third Tab content is here!"

    } else if ( element === "fourth-tab") {
        tabText.innerText = "Fourth Tab content is here!"
    } 
})