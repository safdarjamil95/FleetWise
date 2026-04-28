const assert = require("node:assert/strict");
const { findBestConfigurations, recommendAircraft } = require("../js/optimizer");
const aircraft = require("../js/aircraftData");

function baseInput(overrides = {}) {
  return {
    capacity: 10,
    demand: {
      economy: 10,
      business: 10,
      first: 10,
      ...overrides.demand
    },
    revenue: {
      economy: 100,
      business: 250,
      first: 500,
      ...overrides.revenue
    },
    allowedClasses: {
      economy: true,
      business: true,
      first: true,
      ...overrides.allowedClasses
    },
    seatUnits: {
      economy: 1,
      business: 2,
      first: 3,
      ...overrides.seatUnits
    },
    allowOverDemand: false,
    resultLimit: 5,
    ...overrides
  };
}

function run() {
  assert(aircraft.length > 300);
  assert(aircraft.every((plane) => Number.isFinite(plane.range) && plane.range > 0));
  assert(aircraft.every((plane) => Number.isFinite(plane.capacity) && plane.capacity > 0));
  assert(aircraft.every((plane) => Number.isFinite(plane.speedKph) && plane.speedKph > 0));
  assert(aircraft.every((plane) => Number.isFinite(plane.fuelPerKm) && plane.fuelPerKm > 0));
  assert(aircraft.every((plane) => Number.isFinite(plane.co2PerKm) && plane.co2PerKm > 0));
  assert.equal(Math.floor(184 / 2), 92);
  assert.equal(Math.floor(184 / 3), 61);

  let results = findBestConfigurations(baseInput({
    allowedClasses: { economy: true, business: false, first: false }
  }));
  assert(results.length > 0);
  assert(results.every((result) => result.seats.business === 0 && result.seats.first === 0));

  results = findBestConfigurations(baseInput({
    allowedClasses: { economy: false, business: true, first: false }
  }));
  assert(results.every((result) => result.seats.economy === 0 && result.seats.first === 0));

  results = findBestConfigurations(baseInput({
    allowedClasses: { economy: false, business: false, first: true }
  }));
  assert(results.every((result) => result.seats.economy === 0 && result.seats.business === 0));

  results = findBestConfigurations(baseInput());
  assert(results.every((result) => result.usedCapacity <= 10));
  assert(results.every((result) => result.seats.economy <= 10));
  assert(results.every((result) => result.seats.business <= 10));
  assert(results.every((result) => result.seats.first <= 10));

  results = findBestConfigurations(baseInput({
    demand: { economy: 1, business: 0, first: 0 },
    allowedClasses: { economy: true, business: false, first: false }
  }));
  assert(results.every((result) => result.seats.economy <= 1));

  results = findBestConfigurations(baseInput({
    demand: { economy: 1, business: 0, first: 0 },
    allowedClasses: { economy: true, business: false, first: false },
    allowOverDemand: true
  }));
  assert(results[0].seats.economy > 1);

  results = findBestConfigurations(baseInput());
  const revenues = results.map((result) => result.estimatedRevenue);
  assert.deepEqual(revenues, [...revenues].sort((a, b) => b - a));

  results = findBestConfigurations(baseInput({
    capacity: 5,
    demand: { economy: 5, business: 5, first: 0 },
    revenue: { economy: 100, business: 200, first: 0 },
    allowedClasses: { economy: true, business: true, first: false },
    seatUnits: { economy: 1, business: 2, first: 3 }
  }));
  assert.equal(results[0].unusedCapacity, 0);

  results = findBestConfigurations(baseInput({
    capacity: 0,
    demand: { economy: 0, business: 0, first: 0 },
    allowedClasses: { economy: false, business: false, first: false }
  }));
  assert.deepEqual(results, []);

  results = recommendAircraft({
    routeDistance: 7000,
    demand: { economy: 180, business: 30, first: 10 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    resultLimit: 10
  });
  assert(results.length > 0);
  assert(results.every((result) => result.aircraft.range >= 7000));
  assert(results.every((result) => result.configuration.usedCapacity <= result.aircraft.capacity));
  assert(results.every((result) => result.flightsPerDay >= 1));
  assert(results.every((result) => result.dailySeats.economy === result.configuration.seats.economy * result.flightsPerDay));
  assert(results.every((result) => result.tripsToCoverDemand >= 1));
  assert(results.every((result) => Number.isFinite(result.dailyFuel) && result.dailyFuel > 0));
  assert(results.every((result) => Number.isFinite(result.dailyCo2) && result.dailyCo2 > 0));

  const scores = results.map((result) => result.score);
  assert.deepEqual(scores, [...scores].sort((a, b) => b - a));

  const normalSpeedResults = recommendAircraft({
    routeDistance: 5000,
    demand: { economy: 500, business: 80, first: 20 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    gameSpeedMultiplier: 1,
    resultLimit: 1
  });
  const fourXResults = recommendAircraft({
    routeDistance: 5000,
    demand: { economy: 500, business: 80, first: 20 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    gameSpeedMultiplier: 4,
    resultLimit: 1
  });
  assert(normalSpeedResults.length > 0);
  assert(fourXResults.length > 0);
  assert(fourXResults[0].flightsPerDay >= normalSpeedResults[0].flightsPerDay);

  const fitOnlyResults = recommendAircraft({
    routeDistance: 3000,
    demand: { economy: 800, business: 200, first: 50 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    resultLimit: 10
  });
  const lowFuelResults = recommendAircraft({
    routeDistance: 3000,
    demand: { economy: 800, business: 200, first: 50 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    preferences: { preferLowFuel: true, preferLowCo2: false },
    resultLimit: 10
  });
  assert(fitOnlyResults.length > 0);
  assert(lowFuelResults.length > 0);
  assert(lowFuelResults[0].dailyFuel <= Math.max(...fitOnlyResults.map((result) => result.dailyFuel)));

  const efficientWidebodyResults = recommendAircraft({
    routeDistance: 5000,
    demand: { economy: 850, business: 120, first: 30 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    preferences: { preferLowFuel: true, preferLowCo2: true },
    resultLimit: 5
  });
  assert.deepEqual(
    efficientWidebodyResults.slice(0, 2).map((result) => result.aircraft.model),
    ["A330-800neo", "A330-900neo"]
  );

  results = recommendAircraft({
    routeDistance: 5000,
    demand: { economy: 250, business: 40, first: 10 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    maxAircraftBudget: 25000000,
    resultLimit: 10
  });
  assert(results.length > 0);
  assert(results.every((result) => result.aircraft.price <= 25000000));

  results = recommendAircraft({
    routeDistance: 3000,
    demand: { economy: 0, business: 300, first: 0 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    resultLimit: 10
  });
  assert(results.length > 0);
  assert(results.every((result) => result.configuration.seats.economy === 0));
  assert(results.every((result) => result.configuration.seats.first === 0));

  results = recommendAircraft({
    routeDistance: 3000,
    demand: { economy: 800, business: 0, first: 100 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft,
    resultLimit: 10
  });
  assert(results.length > 0);
  assert(results.every((result) => result.configuration.seats.business === 0));

  const b737Only = aircraft.filter((plane) => plane.model === "B737-800");
  results = recommendAircraft({
    routeDistance: 1000,
    demand: { economy: 0, business: 0, first: 90 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: b737Only,
    resultLimit: 1
  });
  assert.equal(results.length, 1);
  assert.equal(results[0].aircraft.capacity, 184);
  assert.equal(results[0].configuration.seats.first, 61);
  assert.equal(results[0].configuration.seats.economy, 0);
  assert.equal(results[0].configuration.seats.business, 0);

  const b737MixedRoute = {
    routeDistance: 1000,
    demand: { economy: 500, business: 300, first: 150 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: b737Only,
    resultLimit: 1
  };
  const balancedB737 = recommendAircraft({
    ...b737MixedRoute,
    preferences: { classPriority: "balanced" }
  })[0];
  const premiumB737 = recommendAircraft({
    ...b737MixedRoute,
    preferences: { classPriority: "premium" }
  })[0];
  const firstPriorityB737 = recommendAircraft({
    ...b737MixedRoute,
    preferences: { classPriority: "first" }
  })[0];
  const businessPriorityB737 = recommendAircraft({
    ...b737MixedRoute,
    preferences: { classPriority: "business" }
  })[0];
  assert(premiumB737.configuration.seats.business + premiumB737.configuration.seats.first > balancedB737.configuration.seats.business + balancedB737.configuration.seats.first);
  assert(firstPriorityB737.configuration.seats.first > premiumB737.configuration.seats.first);
  assert(businessPriorityB737.configuration.seats.business > premiumB737.configuration.seats.business);

  const lowFirstDemandRoute = {
    routeDistance: 1000,
    demand: { economy: 500, business: 300, first: 10 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: b737Only,
    resultLimit: 1
  };
  const lowFirstBalanced = recommendAircraft({
    ...lowFirstDemandRoute,
    preferences: { classPriority: "balanced" }
  })[0];
  const lowFirstPriority = recommendAircraft({
    ...lowFirstDemandRoute,
    preferences: { classPriority: "first" }
  })[0];
  assert(lowFirstPriority.configuration.seats.first > lowFirstBalanced.configuration.seats.first);
  assert(lowFirstPriority.configuration.seats.economy > 0);
  assert(lowFirstPriority.configuration.seats.business > 0);
  assert(lowFirstPriority.configuration.seats.first < 10);

  results = recommendAircraft({
    routeDistance: 800,
    demand: { economy: 1000, business: 0, first: 0 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: [
      {
        manufacturer: "Test",
        model: "Nearly Full But Unmet",
        price: 1,
        capacity: 33,
        range: 1000,
        speedKph: 1000,
        fuelPerKm: 1,
        co2PerKm: 1
      },
      {
        manufacturer: "Test",
        model: "Covers Demand",
        price: 2,
        capacity: 167,
        range: 1000,
        speedKph: 1000,
        fuelPerKm: 5,
        co2PerKm: 5
      }
    ],
    resultLimit: 2
  });
  assert.equal(results[0].aircraft.model, "Covers Demand");
  assert.equal(results[0].unmetDemandUnits, 0);

  results = recommendAircraft({
    routeDistance: 800,
    demand: { economy: 1000, business: 0, first: 0 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: [
      {
        manufacturer: "Test",
        model: "Cannot Cover Demand",
        price: 1,
        capacity: 33,
        range: 1000,
        speedKph: 1000,
        fuelPerKm: 1,
        co2PerKm: 1
      }
    ],
    resultLimit: 2
  });
  assert.equal(results.length, 1);
  assert.equal(results[0].aircraft.model, "Cannot Cover Demand");
  assert(results[0].unmetDemandUnits > 0);

  const firstPriorityShortfall = recommendAircraft({
    routeDistance: 1000,
    demand: { economy: 1000, business: 800, first: 500 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: b737Only,
    preferences: { classPriority: "first" },
    resultLimit: 1
  })[0];
  const balancedShortfall = recommendAircraft({
    routeDistance: 1000,
    demand: { economy: 1000, business: 800, first: 500 },
    seatUnits: { economy: 1, business: 2, first: 3 },
    aircraft: b737Only,
    preferences: { classPriority: "balanced" },
    resultLimit: 1
  })[0];
  assert(firstPriorityShortfall.unmetDemand.first < balancedShortfall.unmetDemand.first);

  console.log("optimizer tests passed");
}

run();


