# Student Guide: From Endpoint to Interface

## The challenge

Finish the starter application so a user can request a random quote without reloading the page. Your code must make the waiting state, successful result, and failure state understandable.

This is a reasoning exercise as much as a coding exercise. You should be able to explain every line you keep, including code suggested by an AI assistant.

## What you already need to know

- basic JavaScript variables and functions;
- `document.querySelector()` and `textContent`;
- click-event listeners;
- how to open the browser console.

You do not need prior API experience.

## Step 1: Inspect before implementing

Open the [DummyJSON random quote endpoint](https://dummyjson.com/quotes/random) in a browser and compare the result with the [Quotes documentation](https://dummyjson.com/docs/quotes).

Record three observations:

1. What is the endpoint?
2. Which properties contain the text you want to display?
3. Which property is useful to the API but unnecessary for this interface?

Do not ask an AI assistant to write code yet. First establish what the API actually returns.

## Step 2: Map the request pipeline

Use this workflow to organize your implementation:

| Step | Question to answer | Evidence that it works |
| --- | --- | --- |
| Request | Where is the network request sent? | The Network panel shows the endpoint. |
| Validate | Was the HTTP response successful? | Unsuccessful status codes produce an error. |
| Parse | How does the body become JavaScript data? | The next `.then()` receives an object. |
| Select | Which properties does the interface need? | You can name the quote and author fields. |
| Display | How will the user see the result safely? | The page changes through `textContent`. |

## Step 3: Implement one responsibility at a time

Work in `demo-starter/script.js`.

### Loading state

- Disable the request button.
- Change its label while the request is pending.
- Update the status region with a short progress message.

Test this state before moving on. A delayed response in the browser Network panel can make it easier to observe.

### Request, validation, and parsing

- Call `fetch(API_URL)`.
- In the first `.then()`, inspect `response.ok`.
- Throw an `Error` when the response is not successful.
- Return `response.json()` when it is successful.

Remember: `fetch()` can resolve even when the server returns an HTTP error. That is why the validation step is separate.

### Selection and display

- In the next `.then()`, inspect the parsed object.
- Confirm the expected text fields exist.
- Write the quote and author with `textContent`.
- Update the status message to describe success.

Do not use `innerHTML` for remote content. The API controls those strings, not your page.

### Failure and cleanup

- Use `.catch()` to show a useful message in the interface.
- Log the technical error for debugging.
- Use `.finally()` to restore the button whether the request succeeded or failed.

## Step 4: Ask AI with boundaries

Try a request like this:

> I am a beginner working in `demo-starter/script.js`. Help me complete only the response-validation TODO. Use vanilla JavaScript, `fetch()`, and Promise chaining with `.then()`—not `async`/`await`. Explain why `response.ok` needs an explicit check. Do not rewrite the full file. End with one way I can test the change.

Before accepting a suggestion, check:

- Did it follow the requested syntax and scope?
- Does it use fields that appear in the current API documentation?
- Does it preserve `textContent` for remote strings?
- Can you explain how an error reaches `.catch()`?
- Did you run it instead of assuming it works?

Never paste credentials, private repositories, learner data, internal source code, or sensitive organizational information into an AI tool.

## Step 5: Test deliberately

Run at least these checks:

- The button receives keyboard focus and works with Enter or Space.
- The button is disabled while the request is pending.
- A successful request replaces both the quote and author.
- Repeated requests display new results without refreshing the page.
- Status text changes for loading, success, and failure.
- Remote strings are assigned with `textContent`.
- A forced invalid endpoint reaches the visible error state.
- The original endpoint is restored after the failure test.

## Troubleshooting questions

| Symptom | Start here |
| --- | --- |
| Nothing happens after the click | Confirm the script is loaded and the button selector is correct. |
| The console says a value is `undefined` | Compare your property names with the current JSON response. |
| The Promise chain skips your display step | Check for a thrown error and inspect the Network panel. |
| The button remains disabled | Confirm cleanup happens in `.finally()`. |
| The page prints `[object Object]` | Select a string property instead of displaying the entire object. |

## Reflection

Answer in a few sentences:

1. Which pipeline step was easiest to overlook?
2. What did an AI assistant suggest that you accepted, modified, or rejected?
3. What evidence convinced you the final behavior was correct?
4. How would this workflow change if the API required authentication?

Compare your decisions with `demo-complete/` only after you have tested your own attempt.

