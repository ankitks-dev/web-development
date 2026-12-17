const parks = [
  {
    parkId: "P001",
    name: "Cubbon Park",
    zone: "Central",
    coordinates: [77.5929, 12.9763],
    dailyVisitors: 2500,
    hasPlayground: true,
  },
  {
    parkId: "P002",
    name: "Lalbagh Botanical Garden",
    zone: "South",
    coordinates: [77.5848, 12.9507],
    dailyVisitors: 3000,
    hasPlayground: false,
  },
  {
    parkId: "P003",
    name: "Bugle Rock Park",
    zone: "South",
    coordinates: [12.9416, 77.5698], // WRONG ON PURPOSE: latitude and longitude are reversed
    dailyVisitors: 450,
    hasPlayground: true,
  },
  {
    parkId: "P004",
    name: "Coles Park",
    zone: "East",
    coordinates: [77.613, 12.999],
    dailyVisitors: 650,
    hasPlayground: true,
  },
  {
    parkId: "P005",
    name: "JP Park",
    zone: "West",
    coordinates: [77.561], // WRONG ON PURPOSE: latitude is missing
    dailyVisitors: 900,
    hasPlayground: true,
  },
  {
    parkId: "P006",
    name: "Freedom Park",
    zone: "Central",
    coordinates: ["77.5823", 12.9783], // WRONG ON PURPOSE: first value is text, not a number
    dailyVisitors: 700,
    hasPlayground: false,
  },
  {
    parkId: "P007",
    name: "Test Park",
    zone: "North",
    coordinates: [2.3522, 48.8566], // WRONG ON PURPOSE: this is in Paris, not India
    dailyVisitors: 100,
    hasPlayground: false,
  },
];

// India's approximate boundaries (a rough rectangle)
const minLongitude = 68;
const maxLongitude = 97.5;
const minLatitude = 6.5;
const maxLatitude = 37.5;

function showParks(parkList) {
  if (parkList.length === 0) {
    console.log("No parks found.");
    return;
  }

  for (const park of parkList) {
    console.log(park.parkId + " | " + park.name + " | Zone: " + park.zone);
  }
}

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
function getTotalVisitors() {
  const total = parks.reduce((runningTotal, park) => {
    if (Number.isFinite(park.dailyVisitors)) {
      return runningTotal + park.dailyVisitors;
    }
    return runningTotal; // bad number? skip it
  }, 0);

  return total;
}
function countParksInEachZone() {
  const counts = parks.reduce((zoneCounts, park) => {
    if (zoneCounts[park.zone] === undefined) {
      zoneCounts[park.zone] = 1; // first time we see this zone
    } else {
      zoneCounts[park.zone] = zoneCounts[park.zone] + 1;
    }
    return zoneCounts;
  }, {});

  return counts;
}

// Returns true if a longitude and latitude are inside India's rectangle
function isInsideIndia(longitude, latitude) {
  const longitudeOk = longitude >= minLongitude && longitude <= maxLongitude;
  const latitudeOk = latitude >= minLatitude && latitude <= maxLatitude;
  return longitudeOk && latitudeOk;
}

// Checks one park's coordinates and returns a message.
// "Valid" means everything is fine.
function checkCoordinates(coordinates) {
  // Check 1: are the coordinates missing?
  if (!Array.isArray(coordinates) || coordinates.length !== 2) {
    return "Missing coordinates";
  }

  const longitude = coordinates[0];
  const latitude = coordinates[1];

  // Check 2: are both values real numbers?
  if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) {
    return "Invalid value (not a number)";
  }

  // Check 3: are they inside India?
  if (isInsideIndia(longitude, latitude)) {
    return "Valid";
  }

  // Check 4: would they be inside India if we swap them?
  if (isInsideIndia(latitude, longitude)) {
    return "Reversed (should be [longitude, latitude])";
  }

  // Check 5: none of the above, so it is somewhere else
  return "Outside India";
}

function showIncorrectRecords() {
  let badCount = 0;

  for (const park of parks) {
    const result = checkCoordinates(park.coordinates);

    if (result !== "Valid") {
      console.log("WARNING: " + park.parkId + " - " + park.name + " -> " + result);
      badCount = badCount + 1;
    }
  }

  console.log("Total incorrect records: " + badCount);
}
cd
console.log("===== ALL PARKS =====");
showParks(parks);
console.log("Total number of parks: " + parks.length);

console.log("\n===== SEARCH =====");
console.log(findParkById("P002"));
console.log(findParkById("P999"));

console.log("\n===== PARKS IN SOUTH ZONE =====");
showParks(getParksByZone("South"));

console.log("\n===== PARKS WITH PLAYGROUND =====");
showParks(getParksWithPlayground());

console.log("\n===== PARKS WITH MORE THAN 700 VISITORS =====");
showParks(getParksWithMoreVisitors(700));

console.log("\n===== STATISTICS =====");
console.log("Total daily visitors: " + getTotalVisitors());
console.log("Parks with playground: " + getParksWithPlayground().length);
console.log("Parks in each zone:");
console.log(countParksInEachZone());

console.log("\n===== COORDINATE CHECK FOR EACH PARK =====");
for (const park of parks) {
  console.log(park.parkId + ": " + checkCoordinates(park.coordinates));
}

console.log("\n===== INCORRECT RECORDS =====");
showIncorrectRecords();
