# React DevTools Debugging Lab

A small task tracker for practicing component inspection, state tracing, and props debugging with React Developer Tools.

## Run the app

```sh
npm install
npm start
```

The development server opens the app at `http://localhost:3000`.

## React Developer Tools walkthrough

Install **React Developer Tools** from the [Chrome Web Store](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) or the [Firefox Add-ons site](https://addons.mozilla.org/firefox/addon/react-devtools/). Open the running app, open browser developer tools, and select the **Components** tab.

The component tree is:

```text
App
+-- TaskSummary
`-- TaskList
    +-- TaskItem
    +-- TaskItem
    `-- TaskItem
```

Select `App` to inspect its `tasks`, `title`, and `nextId` state. Select `TaskSummary` to see the `tasks` prop; select a `TaskItem` to inspect its `task` and `onToggle` props. Toggle a task and watch the corresponding state and derived summary values update. Add a task and verify that the new item receives its own props.

## Debugging process and fixes

This workspace did not contain a starter app, so the task tracker was created as a clean debugging sample. Follow the tree in the Components tab, inspect each component's props/state, then toggle, add, and clear tasks while watching the rendered values. The review focuses on common state/props failure points:

- **Summary does not match the list:** calculate active and completed totals from the current `tasks` prop instead of maintaining duplicate counters that can drift.
- **A task checkbox does not update the parent:** pass the `onToggle` callback from `App` through `TaskList` to each `TaskItem`, and call it with the task id.
- **A completed task changes unexpectedly:** update state immutably with `map` and object spread rather than mutating an existing task or array.
- **Blank tasks appear in the list:** trim the controlled input before adding, and prevent empty/whitespace-only submissions.
- **Clearing tasks removes active work:** filter by `!task.completed` so only completed items are removed.

Because there was no broken starter behavior to reproduce, these are potential failure modes checked during implementation rather than defects observed in a supplied app. The current implementation addresses each one. The automated tests cover toggling and derived counts, adding trimmed input, clearing only completed tasks, and rejecting whitespace-only input.

Run them with:

```sh
npm test -- --watchAll=false
```
