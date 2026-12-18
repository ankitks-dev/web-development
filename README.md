# Bengaluru Park Inventory

Web development assignment using HTML, CSS and JavaScript.

There are 7 sample parks in the dataset. The page shows the park details, visitor count and playground availability. Parks can be searched by ID or filtered by zone.

Some of the coordinates are intentionally wrong to test whether the program can identify missing or reversed coordinates and values outside the approximate India boundary.

## How to run

Open `index.html` in a browser. Keep `script.js` in the same folder.

`index.js` is the console version of the assignment. Remove the extra `cd` line in the file before running it with Node.js:

```
node index.js
```

## Screenshots

Initial testing of the search and park table. The summary display issue shown here has been fixed in the updated HTML and JS files.

![Park search](screenshots/park-inventory.webp)

![Park details and coordinate validation](screenshots/park-search-and-validation.webp)
