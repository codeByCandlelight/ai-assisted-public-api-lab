const API_URL = "https://dummyjson.com/quotes/random";

const quoteButton = document.querySelector("#quote-button");
const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const requestStatus = document.querySelector("#request-status");

function loadQuote() {
  requestStatus.textContent =
    "Complete the TODO steps in script.js, then try this button again.";

  // TODO 1 — Loading state:
  // Disable the button and tell the user a request is in progress.

  // TODO 2 — Request:
  // Call fetch() with API_URL.

  // TODO 3 — Validate and parse:
  // Check response.ok. Throw an Error if it is false.
  // Return response.json() when the response is successful.

  // TODO 4 — Select and display:
  // Read the quote and author fields from the parsed data.
  // Display both values with textContent.

  // TODO 5 — Recover:
  // Add a useful catch() message and restore the button in finally().

  console.log("Quote text element:", quoteText);
  console.log("Quote author element:", quoteAuthor);
}

quoteButton.addEventListener("click", loadQuote);

