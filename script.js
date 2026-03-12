function scrollToSection(sectionId){
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth"
  });
}

/* Stop form from refreshing page */

const form = document.querySelector("form");

form.addEventListener("submit", function(event){
  event.preventDefault();
  alert("Form submitted successfully!");
});