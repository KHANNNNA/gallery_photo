function initGallery(){
    console.log("Gallery Loaded");

    addTabIndex();
}

function addTabIndex(){
    let images = document.querySelectorAll("img");

    for(let i = 0; i < images.length; i++){
        images[i].setAttribute("tabindex", "0");
        console.log("Tabindex added to image " + (i+1));
    }
}

function showCaption(img){
    let caption = img.nextElementSibling;
    caption.style.visibility = "visible";

    console.log("Mouse or keyboard focus on image");
}

function hideCaption(img){
    let caption = img.nextElementSibling;
    caption.style.visibility = "hidden";

    console.log("Mouse or keyboard left image");
}