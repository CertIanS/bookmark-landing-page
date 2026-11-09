var bookmarking = document.getElementById("bookmarking");
var intelligent = document.getElementById("intelligent");
var share = document.getElementById("share");
var mobileMenu = document.getElementById("mobileMenu");

function openSection(id){
    if(id.includes("bookmarking")){
        console.log("bookmarking");
        bookmarking.style.display = "block";
        intelligent.style.display = "none";
        share.style.display = "none";
        document.getElementById("intelligentLink").style.textDecoration = "none";
        document.getElementById("shareLink").style.textDecoration = "none";
    }else if(id.includes("intelligent")){
        console.log("intelligent");
        intelligent.style.display = "block";
        bookmarking.style.display = "none";
        share.style.display = "none"
        document.getElementById("bookmarkingLink").style.textDecoration = "none";
        document.getElementById("shareLink").style.textDecoration = "none";
    }else if(id.includes("share")){
        console.log("share");
        share.style.display = "block";
        bookmarking.style.display = "none";
        intelligent.style.display = "none";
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