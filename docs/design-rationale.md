# Design Rationale

## Learning problem

Beginner developers often understand functions, event listeners, and DOM updates separately but lose the thread when network behavior, documentation, JSON, and AI-generated suggestions arrive together. This lab makes that integration visible through a five-part workflow:

**Request → Validate → Parse → Select → Display**

The sequence gives learners a stable mental model they can reuse with other endpoints.

## Why this API

DummyJSON's random quote endpoint requires no account or credential and returns a small object containing `id`, `quote`, and `author`. The response is simple enough to inspect quickly, while the random result makes a refresh button meaningful. The endpoint did not appear in the prior contracted materials used only as background for this reconstruction.

## Starter and completed environments

Both environments share the same interface so learners can focus on behavior rather than reconcile two unrelated designs.

The starter provides DOM references, an event listener, a visible placeholder, and five responsibility-based TODOs. It does not include the request solution. The completed version separates interface helpers from the Promise chain so a learner can identify state management, response handling, rendering, and recovery.

## AI-assistance strategy

Repository instructions constrain a coding assistant to the learner's current level. The assistant is asked to:

- work one responsibility at a time;
- explain before expanding the solution;
- preserve vanilla JavaScript and Promise chaining;
- point back to documentation when the response shape is uncertain;
- require testing and learner explanation;
- avoid credentials, private code, and sensitive information.

This treats AI as a source of proposals that require human evaluation, not an answer dispenser.

## Reliability and safety improvements

The completed example checks `response.ok`, verifies expected fields, represents loading and failure states, disables repeated requests while pending, and restores controls through `.finally()`.

API strings are assigned through `textContent`. The implementation never inserts remote strings as HTML.

## Accessibility decisions

- The document uses semantic landmarks, ordered steps, headings, a real button, a block quotation, and a skip link.
- The button retains native keyboard behavior and has a high-visibility focus outline.
- Status changes use `role="status"`.
- The quote panel uses a polite live region so changed content can be announced.
- Loading state is communicated through both text and the disabled control, not color alone.
- The layout adapts for small screens and respects reduced-motion preferences.

## Intentional limits

The lab avoids frameworks, authentication, storage, complex response nesting, custom build tooling, and multiple endpoints. Those topics could be valuable later, but they would compete with the core request pipeline in an introductory experience.

The styling is polished enough to demonstrate a credible interface while remaining secondary to the JavaScript workflow.

## Clean-room attribution

This portfolio sample is an independently reconstructed developer-education artifact based on a live learning experience I previously designed and facilitated. All public wording, code, repository structure, and supporting materials were created anew. Employer branding, proprietary curriculum, internal links, learner information, and original contracted materials are not included.

