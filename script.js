// Search functionality
function search() {
  const input = document.getElementById("searchInput").value;
  if (input) {
    alert("Searching for: " + input);
  } else {
    alert("Please enter a keyword to search.");
  }
}

function resetSearch() {
  document.getElementById("searchInput").value = "";
  alert("Search reset!");
}



// Contact Form Handling
function handleSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert("Thank you, " + name + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
  } else {
    alert("Please fill out all fields.");
  }
  return false;
}
