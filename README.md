# Bengaluru Park Inventory Management

A beginner-level JavaScript console application for managing and inspecting sample public park information across Bengaluru's zones. This assignment demonstrates JavaScript data handling, reusable functions, array operations, and basic GIS coordinate validation.

## Objectives

- Display park names, IDs, zones, and the total number of parks.
- Search for a park by its unique ID, including a not-found response.
- Filter parks by zone, playground availability, and more than 700 daily visitors.
- Calculate total daily visitors, playground counts, and zone-wise park counts.
- Validate coordinates in `[longitude, latitude]` format.
- Identify and report records with reversed, missing, non-numeric, or out-of-bounds coordinates.

## Technology

- JavaScript (ES6+)
- Node.js (console execution)
- No external packages or database required

## Getting started

Clone the repository and check out the assignment branch:

```bash
git clone --branch bengaluru-park-inventory https://github.com/ankitks-dev/web-development.git
cd web-development
```

If you already have the repository locally:

```bash
git fetch origin
git switch bengaluru-park-inventory
git pull
```

> **Current known issue:** The uploaded [index.js](index.js) contains a standalone `cd` on line 171, immediately before the main program. Remove that line in your local copy before running; otherwise Node.js raises `ReferenceError: cd is not defined`. The `cd` command belongs in the terminal, not JavaScript.

Run the program:

```bash
node index.js
```

To save the console output for submission:

```bash
node index.js > console-output.txt
```

## Dataset

The application uses an array of seven park objects. Each object contains the following fields:

| Property | Type | Description |
| --- | --- | --- |
| `parkId` | String | Unique park identifier |
| `name` | String | Park name |
| `zone` | String | Municipal zone |
| `coordinates` | Array | Expected order: `[longitude, latitude]` |
| `dailyVisitors` | Number | Sample daily visitor count |
| `hasPlayground` | Boolean | Whether the park has playground facilities |

Example:

```js
{
  parkId: "P001",
  name: "Cubbon Park",
  zone: "Central",
  coordinates: [77.5929, 12.9763],
  dailyVisitors: 2500,
  hasPlayground: true
}
```

The dataset is illustrative and is not an official municipal inventory. Four records intentionally contain coordinate errors to demonstrate the validation logic.

## Implementation

| Function | Purpose |
| --- | --- |
| `showParks(parkList)` | Displays the ID, name, and zone of each park using `for...of`; handles empty lists. |
| `findParkById(id)` | Uses `find()` to return a matching record or a not-found message. |
| `getParksByZone(zoneName)` | Uses `filter()` to select parks by zone. |
| `getParksWithPlayground()` | Selects records where `hasPlayground` is `true`. |
| `getParksWithMoreVisitors(limit)` | Selects records strictly above the visitor threshold. |
| `getTotalVisitors()` | Uses `reduce()` to sum finite visitor counts. |
| `countParksInEachZone()` | Uses `reduce()` to calculate park counts by zone. |
| `isInsideIndia(longitude, latitude)` | Checks a point against an approximate geographic rectangle. |
| `checkCoordinates(coordinates)` | Checks array structure, numeric values, coordinate order, and bounds. |
| `showIncorrectRecords()` | Prints warnings containing the ID and name of each problematic record. |

Filtering does not modify the original dataset. Incorrect coordinate records remain in the inventory, so statistics include all seven parks.

## GIS coordinate validation

The expected format is `[longitude, latitude]`. The program uses the following approximate India bounding rectangle:

| Axis | Minimum | Maximum |
| --- | ---: | ---: |
| Longitude (°E) | 68 | 97.5 |
| Latitude (°N) | 6.5 | 37.5 |

Validation checks that the coordinates are a two-element array and that both elements are finite numbers using `Number.isFinite()`. If the coordinates fail the normal bounds check but pass when swapped, the record is reported as reversed. Other pairs failing the bounds check are reported as outside India.

| Park ID | Park name | Test case |
| --- | --- | --- |
| P003 | Bugle Rock Park | Reversed coordinates |
| P005 | JP Park | Missing latitude |
| P006 | Freedom Park | Longitude stored as text |
| P007 | Test Park | Coordinates outside India |

The validation flags errors but does not automatically correct or delete records. The rectangle is a coarse geographic screening method; it does not prove that a point lies within India's actual national boundary or Bengaluru's municipal boundary.

## Sample results

The following results were verified by executing a temporary copy of the uploaded program with the standalone `cd` line removed.

| Metric | Result |
| --- | ---: |
| Total parks | 7 |
| Total daily visitors | 8,300 |
| Parks in South zone | 2 |
| Parks with playgrounds | 4 |
| Parks with more than 700 visitors | 3 |
| Valid coordinate records | 3 |
| Incorrect coordinate records | 4 |

### Zone-wise distribution

| Zone | Number of parks |
| --- | ---: |
| Central | 2 |
| South | 2 |
| East | 1 |
| West | 1 |
| North | 1 |

### Example console output

```text
===== STATISTICS =====
Total daily visitors: 8300
Parks with playground: 4
Parks in each zone:
{ Central: 2, South: 2, East: 1, West: 1, North: 1 }

===== INCORRECT RECORDS =====
WARNING: P003 - Bugle Rock Park -> Reversed (should be [longitude, latitude])
WARNING: P005 - JP Park -> Missing coordinates
WARNING: P006 - Freedom Park -> Invalid value (not a number)
WARNING: P007 - Test Park -> Outside India
Total incorrect records: 4
```

## Learning outcomes

- Working with arrays and objects to represent structured data.
- Using `for...of`, `find()`, `filter()`, and `reduce()`.
- Writing reusable functions with meaningful parameters.
- Handling missing and incorrect data without mutating the original array.
- Applying longitude and latitude concepts to basic GIS validation.

## Assignment files

- [index.js](index.js) — JavaScript source and console demonstrations.
- [README.md](README.md) — project documentation and implementation notes.
- `NOTES.md` and `console-output.txt` — separate submission deliverables to be added if required by the assignment; they are not currently in this branch.

**Assignment branch:** `bengaluru-park-inventory`
