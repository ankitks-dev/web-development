# How the web works

## Some terms

**Client and server:** A client is the program asking for something, like my web browser. The server receives the request and sends the data or page back.

**Request and response:** A request tells the server what the client wants to do. A response is what the server sends back, including a status code and usually some data.

**Status code:** This tells me the result of a request. For example, 200 means the request was successful and 404 means the requested item could not be found.

**API:** An API gives one program a way to ask another program for data or to perform an action.

**JSON:** JSON is a text format for sharing data. It uses keys and values, and a value can also be another object, a number or a list.

**Terminal:** The terminal is where I type commands to run programs or work with files instead of clicking through menus.

**Node and npm:** Node lets JavaScript run outside the browser. npm helps install and manage packages needed for a JavaScript project.

**Vite:** Vite helps set up a frontend project and run a local development server so I can see changes while working.

**Git commit:** A commit saves a snapshot of changes in Git along with a message explaining what changed.

## A real request

A request in the workspace browser test was:

- URL: `http://127.0.0.1:5182/`
- Method: GET
- Status code: 200

It asked the Vite development server to send the HTML page for the React project. The browser loaded the page successfully. The laptop Network-tab screenshot still needs to be added.

The other request was to the public GitHub API at https://api.github.com/repos/maplibre/maplibre-gl-js to get information about the MapLibre GL JS repository.

## Three fields from the GitHub response

The values below were retrieved on 18 December 2026.

- `full_name`: `"maplibre/maplibre-gl-js"` — text (string).
- `id`: `319779344` — number.
- `owner.login`: `"maplibre"` — text inside the nested `owner` object.

## First project

The React + TypeScript starter project is in the `hello-vite` folder. It was scaffolded in the assistant workspace with:

```bash
npm create vite@latest hello-vite -- --template react-ts
cd hello-vite
npm install
npm run dev
```

The installation, build and lint checks passed. The dev server reported that it was ready on localhost. Exposing it using `--host 0.0.0.0` failed due to a workspace network-interface error, but the local server responded when tested on loopback. A real browser loaded the workspace dev server with status 200 and the counter changed from 0 to 1.

![Vite project running in the assistant workspace](../screenshots/hello-vite-workspace.png)

This screenshot shows the workspace test. The project still needs to be run on the learner's own laptop for the assignment evidence.

The `node_modules` folder is ignored by Git.
