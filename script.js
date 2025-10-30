document.addEventListener("DOMContentLoaded", function () {
  const heading = document.getElementById("heading");

  // Show a console message when the page loads
  console.log("Styling test page loaded successfully!");

  // Change the heading color when clicked
  heading.addEventListener("click", function () {
    heading.style.color = "yellow";
    heading.textContent = "Heading Clicked!";
  });
});