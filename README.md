# Bengaluru Park Inventory

This is a small project for my web development assignment. The idea is to display and manage sample park information from different zones of Bengaluru using HTML, CSS and JavaScript.

## What the project does

- Displays the park ID, name, zone and daily visitor count.
- Searches for a park using its ID.
- Filters parks by zone, playground availability and more than 700 daily visitors.
- Calculates the total visitors and the number of parks in each zone.
- Checks for missing, incorrect, reversed and out-of-bounds coordinates.

## Files

| File | Description |
| --- | --- |
| [index.html](index.html) | The web page and its basic styling |
| [script.js](script.js) | JavaScript for the web page, search and filters |
| [index.js](index.js) | The original console-based JavaScript program |

## How to run

### Web page

Download the files in this branch into the same folder and open `index.html` in a browser. No additional packages are needed.

Try searching for `P002`, or choose a zone from the filter dropdown.

### Console program

Node.js is needed for this version. There is currently an extra `cd` line before the main console code in `index.js`; remove that line before running the program.

Open a terminal in the project folder and run:

```bash
node index.js
```

## Sample results

The sample data contains 7 parks.

| Information | Result |
| --- | ---: |
| Total parks | 7 |
| Total daily visitors | 8,300 |
| Parks with playgrounds | 4 |
| Parks with more than 700 daily visitors | 3 |
| Parks with incorrect coordinates | 4 |

## Coordinate validation

Coordinates are stored in the order `[longitude, latitude]`. I have included a few incorrect records in the sample data to test the validation. The program checks whether the coordinates are numbers, whether both values are present, and whether they fall within an approximate bounding box of India. It also checks if the coordinates have been entered in reverse order.

The data is for practice and is not an official park inventory. The bounding box is only an approximate geographic check.


## Screenshots

These screenshots are from the first browser test. The search and table were working, but some of the summary values had not appeared yet. The HTML and JavaScript have since been updated to fix the summary and coordinate warning styles.

### Park inventory page

![Park inventory page showing the search for Bugle Rock Park](screenshots/park-inventory.webp)

### Park search and coordinate validation

![All seven park records, including the coordinate validation messages](screenshots/park-search-and-validation.webp)

## What I learned

This assignment helped me practise arrays, objects, functions, `for...of`, `find()`, `filter()`, `reduce()` and `Number.isFinite()`. The web version also shows how JavaScript can display data in HTML and respond to a search button or dropdown.
