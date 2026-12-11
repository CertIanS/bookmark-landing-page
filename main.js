var mobileMenu = document.getElementById("mobileMenu");
var mainDiv = document.getElementById("main");

function openSection(id){
    if(id.includes("bookmarking")){
        document.getElementById("tabImage").src = "./images/illustration-features-tab-1.svg";
        document.getElementById("tabTitle").textContent = "Bookmark in one click";
        document.getElementById("tabInfo").textContent = "Organize your bookmarks however you like. Our simple drag-and-drop interface " +
        "gives you complete control over how you manage your favourite sites.";
        document.getElementById("intelligentLink").style.textDecoration = "none";
        document.getElementById("shareLink").style.textDecoration = "none";
    }else if(id.includes("intelligent")){
        document.getElementById("tabImage").src = "./images/illustration-features-tab-2.svg";
        document.getElementById("tabTitle").textContent = "Intelligent search";
        document.getElementById("tabInfo").textContent = "Our powerful search feature will help you find saved sites in no time at all. " +
        "No need to trawl through all of your bookmarks.";
        document.getElementById("bookmarkingLink").style.textDecoration = "none";
        document.getElementById("shareLink").style.textDecoration = "none";
    }else if(id.includes("share")){
        document.getElementById("tabImage").src = "./images/illustration-features-tab-3.svg";
        document.getElementById("tabTitle").textContent = "Share your bookmarks";
        document.getElementById("tabInfo").textContent = "Easily share your bookmarks and collections with others. Create a shareable " +
    "link that you can send at the click of a button.";
        document.getElementById("bookmarkingLink").style.textDecoration = "none";
        document.getElementById("intelligentLink").style.textDecoration = "none";
    }
    document.getElementById(id).style.textDecoration = "underline red";
}

function validateEmail(event){
    event.preventDefault();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var validEmail = pattern.test(document.getElementById("email").value);
    if(document.getElementById("email").value === ""){
        document.getElementById("emailError").style.display = "block";
        document.getElementById("emailError").textContent = "This field is required";
        document.getElementById("errorIcon").style.display = "block";
    }
    else if(!validEmail){
        document.getElementById("emailError").style.display = "block";
        document.getElementById("emailError").textContent = "Whoops, make sure it's an email";
        document.getElementById("email").style.border = "1px solid red";
        document.getElementById("errorIcon").style.display = "block";
    }else{
        document.getElementById("emailError").style.display = "none";
        document.getElementById("email").style.border = "none";
        document.getElementById("errorIcon").style.display = "none";
    }
}

function showMobileMenu(){
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("block");
    mainDiv.classList.add("pointer-events-none");
}

function closeMobileMenu(){
    mobileMenu.classList.remove("block");
    mobileMenu.classList.add("hidden");
    mainDiv.classList.remove("pointer-events-none");
}