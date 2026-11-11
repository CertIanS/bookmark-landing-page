/*var bookmarking = document.getElementById("bookmarking");
var intelligent = document.getElementById("intelligent");
var share = document.getElementById("share");*/
var mobileMenu = document.getElementById("mobileMenu");

function openSection(id){
    if(id.includes("bookmarking")){
        /*bookmarking.style.display = "block";
        intelligent.style.display = "none";
        share.style.display = "none";*/
        document.getElementById("tabImage").src = "./images/illustration-features-tab-1.svg";
        document.getElementById("tabTitle").textContent = "Bookmark in one click";
        document.getElementById("tabInfo").textContent = "Organize your bookmarks however you like. Our simple drag-and-drop interface " +
        "gives you complete control over how you manage your favourite sites.";
        document.getElementById("intelligentLink").style.textDecoration = "none";
        document.getElementById("shareLink").style.textDecoration = "none";
    }else if(id.includes("intelligent")){
        /*intelligent.style.display = "block";
        bookmarking.style.display = "none";
        share.style.display = "none"*/
        document.getElementById("tabImage").src = "./images/illustration-features-tab-2.svg";
        document.getElementById("tabTitle").textContent = "Intelligent search";
        document.getElementById("tabInfo").textContent = "Our powerful search feature will help you find saved sites in no time at all. " +
        "No need to trawl through all of your bookmarks.";
        document.getElementById("bookmarkingLink").style.textDecoration = "none";
        document.getElementById("shareLink").style.textDecoration = "none";
    }else if(id.includes("share")){
        /*share.style.display = "block";
        bookmarking.style.display = "none";
        intelligent.style.display = "none";*/
        document.getElementById("tabImage").src = "./images/illustration-features-tab-3.svg";
        document.getElementById("tabTitle").textContent = "Share your bookmarks";
        document.getElementById("tabInfo").textContent = "Easily share your bookmarks and collections with others. Create a shareable " +
    "link that you can send at the click of a button.";
        document.getElementById("bookmarkingLink").style.textDecoration = "none";
        document.getElementById("intelligentLink").style.textDecoration = "none";
    }
    document.getElementById(id).style.textDecoration = "underline red";
}

function validateEmail(){
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var validEmail = pattern.test(document.getElementById("email").value);
    if(document.getElementById("email").value === ""){
        document.getElementById("emailError").style.display = "block";
        document.getElementById("emailError").textContent = "This field is required";
    }
    else if(!validEmail){
        document.getElementById("emailError").style.display = "block";
        document.getElementById("emailError").textContent = "Please enter a valid email address";
        document.getElementById("email").style.border = "1px solid red";
    }else{
        document.getElementById("emailError").style.display = "none";
        document.getElementById("email").style.border = "none";
    }
}

function showMobileMenu(){
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("block");
}

function closeMobileMenu(){
    mobileMenu.classList.remove("block");
    mobileMenu.classList.add("hidden");
}