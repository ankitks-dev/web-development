// Bengaluru Park Inventory - browser version
// This file does the same work as index.js, but shows the results on the web page.
// To use it, open index.html in a browser.


// ============================================
// STEP 1: THE DATA (same as index.js)
// ============================================
// coordinates is written as [longitude, latitude]

const parks = [
  { parkId: "P001", name: "Cubbon Park", zone: "Central", coordinates: [77.5929, 12.9763], dailyVisitors: 2500, hasPlayground: true },
  { parkId: "P002", name: "Lalbagh Botanical Garden", zone: "South", coordinates: [77.5848, 12.9507], dailyVisitors: 3000, hasPlayground: false },
  { parkId: "P003", name: "Bugle Rock Park", zone: "South", coordinates: [12.9416, 77.5698], dailyVisitors: 450, hasPlayground: true },  // reversed on purpose
  { parkId: "P004", name: "Coles Park", zone: "East", coordinates: [77.613, 12.999], dailyVisitors: 650, hasPlayground: true },
  { parkId: "P005", name: "JP Park", zone: "West", coordinates: [77.561], dailyVisitors: 900, hasPlayground: true },                    // latitude missing on purpose
  { parkId: "P006", name: "Freedom Park", zone: "Central", coordinates: ["77.5823", 12.9783], dailyVisitors: 700, hasPlayground: false }, // text instead of number on purpose
  { parkId: "P007", name: "Test Park", zone: "North", coordinates: [2.3522, 48.8566], dailyVisitors: 100, hasPlayground: false },        // outside India on purpose
];

// India's approximate boundaries (a rough rectangle)
const minLongitude = 68;
const maxLongitude = 97.5;
const minLatitude = 6.5;
const maxLatitude = 37.5;


// ============================================
// STEP 2: SEARCH AND FILTER FUNCTIONS (same as index.js)
// ============================================

function findParkById(id) {
  const foundPark = parks.find((park) => park.parkId === id);

  if (foundPark === undefined) {
    return "Sorry, no park found with ID " + id;
  }
  return foundPark;
}

function getParksByZone(zoneName) {
  return parks.filter((park) => park.zone === zoneName);
}

function getParksWithPlayground() {
  return parks.filter((park) => park.hasPlayground === true);
}

function getParksWithMoreVisitors(limit) {
  return parks.filter((park) => park.dailyVisitors > limit);
}


// ============================================
// STEP 3: STATISTICS (same as index.js)
// ============================================

function getTotalVisitors() {
  const total = parks.reduce((runningTotal, park) => {
    if (Number.isFinite(park.dailyVisitors)) {
      return runningTotal + park.dailyVisitors;
    }
    return runningTotal;
  }, 0);

  return total;
}

function countParksInEachZone() {
  const counts = parks.reduce((zoneCounts, park) => {
    if (zoneCounts[park.zone] === undefined) {
      zoneCounts[park.zone] = 1;
    } else {
      zoneCounts[park.zone] = zoneCounts[park.zone] + 1;
    }
    return zoneCounts;
  }, {});

  return counts;
}


// ============================================
// STEP 4: COORDINATE VALIDATION (same as index.js)
// ============================================

function isInsideIndia(longitude, latitude) {
  const longitudeOk = longitude >= minLongitude && longitude <= maxLongitude;
  const latitudeOk = latitude >= minLatitude && latitude <= maxLatitude;
  return longitudeOk && latitudeOk;
}

function checkCoordinates(coordinates) {
  if (!Array.isArray(coordinates) || coordinates.length !== 2) {
    return "Missing coordinates";
  }

  const longitude = coordinates[0];
  const latitude = coordinates[1];

  if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) {
    return "Invalid value (not a number)";
  }

  if (isInsideIndia(longitude, latitude)) {
    return "Valid";
  }

  if (isInsideIndia(latitude, longitude)) {
    return "Reversed (should be [longitude, latitude])";
  }

  return "Outside India";
}


// ============================================
// STEP 5: SHOW THINGS ON THE PAGE
// ============================================
// These functions are NEW. They build pieces of HTML text
// and put them inside elements of index.html.

// Count how many parks have bad coordinates
function countIncorrectRecords() {
  let badCount = 0;

  for (const park of parks) {
    if (checkCoordinates(park.coordinates) !== "Valid") {
      badCount = badCount + 1;
    }
  }

  return badCount;
}

// Fill the four summary values already defined in index.html.
function showSummary() {
  document.getElementById("totalParks").textContent = parks.length;
  document.getElementById("totalVisitors").textContent = getTotalVisitors();
  document.getElementById("playgroundCount").textContent = getParksWithPlayground().length;
  document.getElementById("incorrectCount").textContent = countIncorrectRecords();
}

// Fills the table with the parks we give it
function showParkTable(parkList) {
  const tableBody = document.getElementById("parkTable");
  const countText = document.getElementById("countText");
  let rows = "";

  for (const park of parkList) {
    const status = checkCoordinates(park.coordinates);
    let rowClass = "";
    let statusClass = "status-ok";
    let playgroundText = "No";

    if (status !== "Valid") {
      rowClass = "bad";
      statusClass = "status-bad";
    }

    if (park.hasPlayground === true) {
      playgroundText = "Yes";
    }

    rows = rows +
      '<tr class="' + rowClass + '">' +
        "<td>" + park.parkId + "</td>" +
        "<td>" + park.name + "</td>" +
        "<td>" + park.zone + "</td>" +
        "<td>" + park.dailyVisitors + "</td>" +
        "<td>" + playgroundText + "</td>" +
        '<td class="' + statusClass + '">' + status + "</td>" +
      "</tr>";
  }

  if (parkList.length === 0) {
    rows = '<tr><td colspan="6">No parks found.</td></tr>';
  }

  tableBody.innerHTML = rows;
  countText.textContent = "Showing " + parkList.length + " of " + parks.length + " parks";
}

// Shows the zone counts as a list
function showZoneCounts() {
  const zoneList = document.getElementById("zoneCounts");
  const counts = countParksInEachZone();
  let items = "";

  // for...in goes through the names (keys) of an object
  for (const zoneName in counts) {
    items = items + "<li>" + zoneName + ": " + counts[zoneName] + "</li>";
  }

  zoneList.innerHTML = items;
}

// Shows a warning for each park with bad coordinates
function showWarnings() {
  const warningList = document.getElementById("warnings");
  let items = "";

  for (const park of parks) {
    const result = checkCoordinates(park.coordinates);

    if (result !== "Valid") {
      items = items + "<li><strong>" + park.parkId + " - " + park.name + "</strong>: " + result + "</li>";
    }
  }

  if (items === "") {
    items = "<li>All records are correct.</li>";
  }

  warningList.innerHTML = items;
}


// ============================================
// STEP 6: REACT TO THE USER
// ============================================

// Runs when the user presses the Search button
function handleSearch() {
  const input = document.getElementById("searchInput");
  const resultBox = document.getElementById("searchResult");

  // trim() removes spaces, toUpperCase() makes "p002" work too
  const id = input.value.trim().toUpperCase();

  if (id === "") {
    resultBox.className = "message-box not-found";
    resultBox.textContent = "Please type a park ID first.";
    return;
  }

  const result = findParkById(id);

  // If the result is text, the park was not found
  if (typeof result === "string") {
    resultBox.className = "message-box not-found";
    resultBox.textContent = result;
    return;
  }

  resultBox.className = "message-box";
  resultBox.innerHTML =
    "<strong>" + result.parkId + " - " + result.name + "</strong><br>" +
    "Zone: " + result.zone + "<br>" +
    "Daily visitors: " + result.dailyVisitors + "<br>" +
    "Playground: " + (result.hasPlayground ? "Yes" : "No") + "<br>" +
    "Coordinates: " + JSON.stringify(result.coordinates) + "<br>" +
    "Coordinate status: " + checkCoordinates(result.coordinates);
}

// Runs when the user changes the dropdown
function handleFilter() {
  const choice = document.getElementById("filterSelect").value;
  let selectedParks = [];

  if (choice === "all") {
    selectedParks = parks;
  } else if (choice === "playground") {
    selectedParks = getParksWithPlayground();
  } else if (choice === "busy") {
    selectedParks = getParksWithMoreVisitors(700);
  } else {
    // anything else is a zone name, like "South"
    selectedParks = getParksByZone(choice);
  }

  showParkTable(selectedParks);
}


// ============================================
// STEP 7: START THE PAGE
// ============================================

document.getElementById("searchButton").addEventListener("click", handleSearch);
document.getElementById("filterSelect").addEventListener("change", handleFilter);

// Pressing Enter inside the search box also searches
document.getElementById("searchInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    handleSearch();
  }
});

// Fill the page when it first loads
showSummary();
showParkTable(parks);
showZoneCounts();
showWarnings();
