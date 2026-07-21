const API_URL = "https://dummyjson.com/quotes/random";

const quoteButton = document.querySelector("#quote-button");
const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const requestStatus = document.querySelector("#request-status");

function setLoadingState(isLoading) {
  quoteButton.disabled = isLoading;
  quoteButton.textContent = isLoading
    ? "Requesting a quote…"
    : "Request another quote";
}

function showQuote(data) {
  if (typeof data.quote !== "string" || typeof data.author !== "string") {
    throw new Error("The API response did not include the expected text fields.");
  }

  quoteText.textContent = `“${data.quote}”`;
  quoteAuthor.textContent = `— ${data.author}`;
}

function showError() {
  quoteText.textContent = "The quote could not be loaded.";
  quoteAuthor.textContent = "Please try the request again.";
}

function loadQuote() {
  setLoadingState(true);
  requestStatus.textContent = "Requesting public API data…";

  fetch(API_URL)
    .then(function validateResponse(response) {
      if (!response.ok) {
        throw new Error(`The request failed with status ${response.status}.`);
      }

      return response.json();
    })
    .then(function displayResponse(data) {
      showQuote(data);
      requestStatus.textContent = "A new quote is ready.";
    })
    .catch(function handleFailure(error) {
      showError();
      requestStatus.textContent =
        "The request did not finish successfully. Check the console for details.";
      console.error("Quote request failed:", error);
    })
    .finally(function restoreControls() {
      setLoadingState(false);
    });
}

quoteButton.addEventListener("click", loadQuote);

