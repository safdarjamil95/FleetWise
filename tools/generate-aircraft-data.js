const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const csvPath = path.join(root, "Airplane Efficiency - PAX.csv");
const outputPath = path.join(root, "js", "aircraftData.js");

function parseCsvLine(line) {
  const values = [];
  let value = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (char === "\"" && nextChar === "\"") {
      value += "\"";
      index += 1;
      continue;
    }

    if (char === "\"") {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      values.push(value.trim());
      value = "";
      continue;
    }

    value += char;
  }

  values.push(value.trim());
  return values;
}

function parseNumber(value) {
  if (!value) return NaN;
  return Number(String(value).replace(/[$,%\s]/g, "").replace(/,/g, ""));
}

function parseAircraftCsv(csv) {
  const aircraft = [];
  let manufacturer = "";

  csv.split(/\r?\n/).forEach((line) => {
    const cells = parseCsvLine(line);
    const firstCell = cells[0] || "";

    if (firstCell.endsWith(" Statistics")) {
      manufacturer = firstCell.replace(" Statistics", "").trim();
      return;
    }

    if (!manufacturer || firstCell === "Aircraft Name" || !firstCell) {
      return;
    }

    const range = parseNumber(cells[2]);
    const speedKph = parseNumber(cells[3]);
    const fuelPerKm = parseNumber(cells[4]);
    const co2PerKm = parseNumber(cells[5]);
    const capacity = parseNumber(cells[6]);
    const price = parseNumber(cells[10]);

    if (![range, speedKph, fuelPerKm, co2PerKm, capacity, price].every(Number.isFinite)) {
      return;
    }

    aircraft.push({
      manufacturer,
      model: firstCell,
      price,
      capacity,
      range,
      speedKph,
      fuelPerKm,
      co2PerKm
    });
  });

  return aircraft;
}

function buildOutput(aircraft) {
  return `(function attachAircraftData(global) {
  const aircraft = ${JSON.stringify(aircraft, null, 2)};

  global.AircraftData = aircraft;

  if (typeof module !== "undefined") {
    module.exports = aircraft;
  }
})(typeof window !== "undefined" ? window : globalThis);
`;
}

const csv = fs.readFileSync(csvPath, "utf8");
const aircraft = parseAircraftCsv(csv);

if (aircraft.length === 0) {
  throw new Error("No aircraft rows parsed from CSV.");
}

fs.writeFileSync(outputPath, buildOutput(aircraft));
console.log(`Generated ${aircraft.length} aircraft records in ${path.relative(root, outputPath)}`);
