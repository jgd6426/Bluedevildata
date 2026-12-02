// header responsiveness
// switch links to hamburger menu on smaller screens

/* Toggle between adding and removing the "responsive" class to topnav when the user clicks on the icon */
function toggleMenu() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
}

// text slideshow for home banner (automatic)
let slideIndex = 0;
showSlides(slideIndex);

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  slides[slideIndex-1].style.display = "block";
  setTimeout(showSlides, 8000); // Change text every 8 seconds
}

// on link click add active class to the link and remove it from the others
const headerLinks = document.querySelectorAll("#header-links a");
headerLinks.forEach(link => {
    link.addEventListener("click", () => {
        headerLinks.forEach(link => link.classList.remove("active"));
        link.classList.add("active"); 
    });
});

function openTab(evt, featureName) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("feature-content");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the link that opened the tab
  document.getElementById(featureName).style.display = "block";
  evt.currentTarget.className += " active";
}