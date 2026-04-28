(function attachOptimizer(global) {
  const CLASSES = ["economy", "business", "first"];

  function findBestConfigurations(input) {
    if (!input || !Number.isFinite(input.capacity) || input.capacity <= 0) {
      return [];
    }

    if (!CLASSES.some((cabinClass) => input.allowedClasses[cabinClass])) {
      return [];
    }

    const resultLimit = Number.isInteger(input.resultLimit) && input.resultLimit > 0
      ? input.resultLimit
      : 5;
    const maxSeats = getMaxSeatsByClass(input);
    const results = [];

    for (let economy = 0; economy <= maxSeats.economy; economy += 1) {
      for (let business = 0; business <= maxSeats.business; business += 1) {
        for (let first = 0; first <= maxSeats.first; first += 1) {
          const seats = { economy, business, first };

          if (!enabledClassesOnly(seats, input.allowedClasses)) continue;
          if (!withinCapacity(seats, input.capacity, input.seatUnits)) continue;
          if (!withinDemand(seats, input.demand, input.allowOverDemand)) continue;

          results.push(buildConfiguration(seats, input));
        }
      }
    }

    return results
      .sort(compareConfigurations)
      .slice(0, resultLimit)
      .map((configuration, index) => ({
        ...configuration,
        rank: index + 1
      }));
  }

  function recommendAircraft(input) {
    const demandUnits = getDemandUnits(input.demand, input.seatUnits);

    if (!Array.isArray(input.aircraft) || input.aircraft.length === 0) {
      return [];
    }

    if (!Number.isFinite(input.routeDistance) || input.routeDistance <= 0 || demandUnits <= 0) {
      return [];
    }

    const preferences = {
      preferLowFuel: Boolean(input.preferences && input.preferences.preferLowFuel),
      preferLowCo2: Boolean(input.preferences && input.preferences.preferLowCo2),
      classPriority: getClassPriority(input.preferences && input.preferences.classPriority)
    };
    const gameSpeedMultiplier = getGameSpeedMultiplier(input.gameSpeedMultiplier);

    const candidates = input.aircraft
      .filter((aircraft) => aircraft.range >= input.routeDistance)
      .filter((aircraft) => isWithinBudget(aircraft, input.maxAircraftBudget))
      .map((aircraft) => {
        const speedKph = getAircraftSpeedKph(aircraft);
        const flightsPerDay = getFlightsPerDay(input.routeDistance, speedKph, gameSpeedMultiplier);
        const dailyFuel = getDailyFuel(aircraft, input.routeDistance, flightsPerDay);
        const dailyCo2 = getDailyCo2(aircraft, input.routeDistance, flightsPerDay);
        const configuration = findBestDailyFitConfiguration({
          capacity: aircraft.capacity,
          demand: input.demand,
          seatUnits: input.seatUnits,
          flightsPerDay,
          classPriority: preferences.classPriority,
          classWeights: getClassWeights(preferences.classPriority)
        });

        if (!configuration || configuration.usedCapacity === 0) {
          return null;
        }

        const dailySeats = multiplySeats(configuration.seats, flightsPerDay);
        const unmetDemand = getUnmetDemand(dailySeats, input.demand);
        const unmetDemandUnits = getUnmetDemandUnits(unmetDemand, input.seatUnits);
        const servedDemandUnits = getServedDemandUnits(dailySeats, input.demand, input.seatUnits);
        const dailyCapacityUnits = aircraft.capacity * flightsPerDay;
        const dailyUsedCapacity = configuration.usedCapacity * flightsPerDay;
        const tripsToCoverDemand = getTripsToCoverDemand(configuration.seats, input.demand);
        const demandCoverage = Math.min(1, servedDemandUnits / demandUnits);
        const usefulCapacityUtilization = dailyCapacityUnits > 0
          ? servedDemandUnits / dailyCapacityUnits
          : 0;
        const fitScore = demandCoverage * 70 + usefulCapacityUtilization * 30;

        return {
          aircraft,
          speedKph,
          gameSpeedMultiplier,
          flightsPerDay,
          dailyFuel,
          dailyCo2,
          configuration,
          dailySeats,
          dailyUsedCapacity,
          tripsToCoverDemand,
          unmetDemand,
          unmetDemandUnits,
          demandCoverage,
          capacityUtilization: usefulCapacityUtilization,
          fitScore,
          fuelScore: 0,
          co2Score: 0,
          score: fitScore
        };
      })
      .filter(Boolean);

    const recommendations = applyPreferenceScores(candidates, preferences)
      .sort(compareRecommendations)
      .slice(0, input.resultLimit || 10)
      .map((recommendation, index) => ({
        ...recommendation,
        rank: index + 1
      }));

    return recommendations;
  }

  function applyPreferenceScores(candidates, preferences) {
    const viableCandidates = getViableCandidates(candidates, preferences);
    const fuelEnabled = preferences.preferLowFuel;
    const co2Enabled = preferences.preferLowCo2;
    const fuelValues = viableCandidates.map((candidate) => candidate.dailyFuel).filter(Number.isFinite);
    const co2Values = viableCandidates.map((candidate) => candidate.dailyCo2).filter(Number.isFinite);
    const fuelRange = getValueRange(fuelValues);
    const co2Range = getValueRange(co2Values);
    const viableSet = new Set(viableCandidates);

    return candidates.map((candidate) => {
      if ((fuelEnabled || co2Enabled) && !viableSet.has(candidate)) {
        return {
          ...candidate,
          fuelScore: 0,
          co2Score: 0,
          score: roundScore(candidate.fitScore * 0.1)
        };
      }

      const fuelScore = fuelEnabled
        ? getLowerIsBetterScore(candidate.dailyFuel, fuelRange)
        : 0;
      const co2Score = co2Enabled
        ? getLowerIsBetterScore(candidate.dailyCo2, co2Range)
        : 0;
      const score = combineScores(candidate.fitScore, fuelScore, co2Score, preferences);

      return {
        ...candidate,
        fuelScore,
        co2Score,
        score
      };
    });
  }

  function getViableCandidates(candidates, preferences) {
    if (!preferences.preferLowFuel && !preferences.preferLowCo2) {
      return candidates;
    }

    const fullCoverageCandidates = candidates.filter((candidate) => candidate.demandCoverage >= 0.98);

    if (fullCoverageCandidates.length > 0) {
      return fullCoverageCandidates;
    }

    const bestCoverage = Math.max(...candidates.map((candidate) => candidate.demandCoverage));
    return candidates.filter((candidate) => candidate.demandCoverage >= bestCoverage * 0.9);
  }

  function combineScores(fitScore, fuelScore, co2Score, preferences) {
    if (preferences.preferLowFuel && preferences.preferLowCo2) {
      return roundScore(fitScore * 0.2 + fuelScore * 0.4 + co2Score * 0.4);
    }

    if (preferences.preferLowFuel) {
      return roundScore(fitScore * 0.3 + fuelScore * 0.7);
    }

    if (preferences.preferLowCo2) {
      return roundScore(fitScore * 0.3 + co2Score * 0.7);
    }

    return roundScore(fitScore);
  }

  function getValueRange(values) {
    if (values.length === 0) {
      return { min: 0, max: 0 };
    }

    return {
      min: Math.min(...values),
      max: Math.max(...values)
    };
  }

  function getLowerIsBetterScore(value, range) {
    if (!Number.isFinite(value)) {
      return 0;
    }

    if (range.max === range.min) {
      return 100;
    }

    return ((range.max - value) / (range.max - range.min)) * 100;
  }

  function roundScore(value) {
    return Math.round(value * 100) / 100;
  }

  function findBestDailyFitConfiguration(input) {
    if (!Number.isFinite(input.capacity) || input.capacity <= 0 || input.flightsPerDay <= 0) {
      return null;
    }

    const maxFirst = getMaxConfiguredSeatsBound("first", input);
    const maxBusiness = getMaxConfiguredSeatsBound("business", input);
    let bestConfiguration = null;

    for (let first = 0; first <= maxFirst; first += 1) {
      const firstCapacity = first * input.seatUnits.first;

      if (firstCapacity > input.capacity) break;

      for (let business = 0; business <= maxBusiness; business += 1) {
        const usedByPremium = firstCapacity + business * input.seatUnits.business;

        if (usedByPremium > input.capacity) break;

        const remainingCapacity = input.capacity - usedByPremium;
        const economy = input.demand.economy > 0
          ? Math.floor(remainingCapacity / input.seatUnits.economy)
          : 0;
        const seats = { economy, business, first };
        const configuration = buildConfiguration(seats, {
          capacity: input.capacity,
          revenue: input.seatUnits,
          seatUnits: input.seatUnits
        });

        configuration.dailyServedUnits = getServedDemandUnits(
          multiplySeats(seats, input.flightsPerDay),
          input.demand,
          input.seatUnits
        );
        configuration.dailyOverageUnits = getDailyOverageUnits(
          multiplySeats(seats, input.flightsPerDay),
          input.demand,
          input.seatUnits
        );
        configuration.priorityUnmetUnits = getPriorityUnmetUnits(
          multiplySeats(seats, input.flightsPerDay),
          input.demand,
          input.seatUnits,
          input.classWeights
        );
        configuration.priorityUnmetRanks = getPriorityUnmetRanks(
          multiplySeats(seats, input.flightsPerDay),
          input.demand,
          input.seatUnits,
          input.classPriority
        );
        configuration.demandFitError = getDemandFitError(
          seats,
          input.demand,
          input.seatUnits,
          input.classWeights
        );

        if (!bestConfiguration || compareDailyFitConfigurations(configuration, bestConfiguration) < 0) {
          bestConfiguration = configuration;
        }
      }
    }

    return bestConfiguration;
  }

  function findBestFitConfiguration(input) {
    if (!Number.isFinite(input.capacity) || input.capacity <= 0) {
      return null;
    }

    const maxFirst = getMaxDemandBound("first", input);
    const maxBusiness = getMaxDemandBound("business", input);
    let bestConfiguration = null;

    for (let first = 0; first <= maxFirst; first += 1) {
      const firstCapacity = first * input.seatUnits.first;

      if (firstCapacity > input.capacity) break;

      for (let business = 0; business <= maxBusiness; business += 1) {
        const usedByPremium = firstCapacity + business * input.seatUnits.business;

        if (usedByPremium > input.capacity) break;

        const remainingCapacity = input.capacity - usedByPremium;
        const economy = Math.min(
          input.demand.economy,
          Math.floor(remainingCapacity / input.seatUnits.economy)
        );
        const seats = { economy, business, first };
        const configuration = buildConfiguration(seats, {
          capacity: input.capacity,
          revenue: input.seatUnits,
          seatUnits: input.seatUnits
        });

        configuration.demandFitError = getDemandFitError(seats, input.demand, input.seatUnits);

        if (!bestConfiguration || compareFitConfigurations(configuration, bestConfiguration) < 0) {
          bestConfiguration = configuration;
        }
      }
    }

    return bestConfiguration;
  }

  function getMaxConfiguredSeatsBound(cabinClass, input) {
    if (input.demand[cabinClass] <= 0) {
      return 0;
    }

    return Math.max(0, Math.floor(input.capacity / input.seatUnits[cabinClass]));
  }

  function compareDailyFitConfigurations(a, b) {
    const priorityComparison = comparePriorityUnmetRanks(a.priorityUnmetRanks, b.priorityUnmetRanks);

    if (priorityComparison !== 0) {
      return priorityComparison;
    }

    if (a.priorityUnmetUnits !== b.priorityUnmetUnits) {
      return a.priorityUnmetUnits - b.priorityUnmetUnits;
    }

    if (a.unusedCapacity !== b.unusedCapacity) {
      return a.unusedCapacity - b.unusedCapacity;
    }

    if (a.demandFitError !== b.demandFitError) {
      return a.demandFitError - b.demandFitError;
    }

    if (b.dailyServedUnits !== a.dailyServedUnits) {
      return b.dailyServedUnits - a.dailyServedUnits;
    }

    if (a.dailyOverageUnits !== b.dailyOverageUnits) {
      return a.dailyOverageUnits - b.dailyOverageUnits;
    }

    return getTotalSeats(b.seats) - getTotalSeats(a.seats);
  }

  function getMaxDemandBound(cabinClass, input) {
    return Math.max(
      0,
      Math.min(
        Math.floor(input.demand[cabinClass]),
        Math.floor(input.capacity / input.seatUnits[cabinClass])
      )
    );
  }

  function compareFitConfigurations(a, b) {
    if (b.usedCapacity !== a.usedCapacity) {
      return b.usedCapacity - a.usedCapacity;
    }

    if (a.demandFitError !== b.demandFitError) {
      return a.demandFitError - b.demandFitError;
    }

    if (a.unusedCapacity !== b.unusedCapacity) {
      return a.unusedCapacity - b.unusedCapacity;
    }

    return getTotalSeats(b.seats) - getTotalSeats(a.seats);
  }

  function getDemandFitError(seats, demand, seatUnits, classWeights = getClassWeights("balanced")) {
    const demandUnits = getWeightedDemandUnits(demand, seatUnits, classWeights);
    const usedCapacity = getUsedCapacity(seats, seatUnits);

    if (demandUnits === 0 || usedCapacity === 0) {
      return 0;
    }

    return CLASSES.reduce((total, cabinClass) => {
      const targetShare = demand[cabinClass] * seatUnits[cabinClass] * classWeights[cabinClass] / demandUnits;
      const servedShare = seats[cabinClass] * seatUnits[cabinClass] / usedCapacity;
      return total + Math.abs(targetShare - servedShare);
    }, 0);
  }

  function getWeightedDemandUnits(demand, seatUnits, classWeights) {
    return CLASSES.reduce((total, cabinClass) => {
      return total + demand[cabinClass] * seatUnits[cabinClass] * classWeights[cabinClass];
    }, 0);
  }

  function getClassPriority(value) {
    return ["balanced", "premium", "first", "business"].includes(value) ? value : "balanced";
  }

  function getClassWeights(classPriority) {
    const weights = {
      balanced: { economy: 1, business: 1, first: 1 },
      premium: { economy: 1, business: 1.45, first: 1.65 },
      first: { economy: 1, business: 1.1, first: 2 },
      business: { economy: 1, business: 2, first: 1.1 }
    };

    return weights[classPriority] || weights.balanced;
  }

  function getMaxSeatsByClass(input) {
    return CLASSES.reduce((maxSeats, cabinClass) => {
      if (!input.allowedClasses[cabinClass]) {
        maxSeats[cabinClass] = 0;
        return maxSeats;
      }

      const capacityBound = Math.floor(input.capacity / input.seatUnits[cabinClass]);
      const demandBound = input.allowOverDemand
        ? capacityBound
        : Math.floor(input.demand[cabinClass]);

      maxSeats[cabinClass] = Math.max(0, Math.min(capacityBound, demandBound));
      return maxSeats;
    }, {});
  }

  function enabledClassesOnly(seats, allowedClasses) {
    return CLASSES.every((cabinClass) => allowedClasses[cabinClass] || seats[cabinClass] === 0);
  }

  function withinCapacity(seats, capacity, seatUnits) {
    return getUsedCapacity(seats, seatUnits) <= capacity;
  }

  function withinDemand(seats, demand, allowOverDemand) {
    if (allowOverDemand) return true;
    return CLASSES.every((cabinClass) => seats[cabinClass] <= demand[cabinClass]);
  }

  function buildConfiguration(seats, input) {
    const usedCapacity = getUsedCapacity(seats, input.seatUnits);
    const estimatedRevenue = CLASSES.reduce(
      (total, cabinClass) => total + seats[cabinClass] * input.revenue[cabinClass],
      0
    );

    return {
      rank: 0,
      seats: { ...seats },
      usedCapacity,
      unusedCapacity: input.capacity - usedCapacity,
      estimatedRevenue,
      revenuePerCapacityUnit: usedCapacity > 0 ? estimatedRevenue / usedCapacity : 0
    };
  }

  function getUsedCapacity(seats, seatUnits) {
    return CLASSES.reduce(
      (total, cabinClass) => total + seats[cabinClass] * seatUnits[cabinClass],
      0
    );
  }

  function compareConfigurations(a, b) {
    if (b.estimatedRevenue !== a.estimatedRevenue) {
      return b.estimatedRevenue - a.estimatedRevenue;
    }

    if (a.unusedCapacity !== b.unusedCapacity) {
      return a.unusedCapacity - b.unusedCapacity;
    }

    return getTotalSeats(b.seats) - getTotalSeats(a.seats);
  }

  function getTotalSeats(seats) {
    return CLASSES.reduce((total, cabinClass) => total + seats[cabinClass], 0);
  }

  function getDemandUnits(demand, seatUnits) {
    return CLASSES.reduce(
      (total, cabinClass) => total + demand[cabinClass] * seatUnits[cabinClass],
      0
    );
  }

  function getUnmetDemand(seats, demand) {
    return CLASSES.reduce((unmet, cabinClass) => {
      unmet[cabinClass] = Math.max(0, demand[cabinClass] - seats[cabinClass]);
      return unmet;
    }, {});
  }

  function getUnmetDemandUnits(unmetDemand, seatUnits) {
    return CLASSES.reduce((total, cabinClass) => {
      return total + unmetDemand[cabinClass] * seatUnits[cabinClass];
    }, 0);
  }

  function getPriorityUnmetUnits(seats, demand, seatUnits, classWeights) {
    return CLASSES.reduce((total, cabinClass) => {
      const unmetSeats = Math.max(0, demand[cabinClass] - seats[cabinClass]);
      return total + unmetSeats * seatUnits[cabinClass] * classWeights[cabinClass];
    }, 0);
  }

  function getPriorityUnmetRanks(seats, demand, seatUnits, classPriority) {
    const unmetUnits = CLASSES.reduce((unmet, cabinClass) => {
      unmet[cabinClass] = Math.max(0, demand[cabinClass] - seats[cabinClass]) * seatUnits[cabinClass];
      return unmet;
    }, {});

    if (classPriority === "first") {
      return [unmetUnits.first, unmetUnits.business, unmetUnits.economy];
    }

    if (classPriority === "business") {
      return [unmetUnits.business, unmetUnits.first, unmetUnits.economy];
    }

    if (classPriority === "premium") {
      return [unmetUnits.business + unmetUnits.first, unmetUnits.first, unmetUnits.business, unmetUnits.economy];
    }

    return [unmetUnits.economy + unmetUnits.business + unmetUnits.first];
  }

  function comparePriorityUnmetRanks(a, b) {
    const length = Math.max(a.length, b.length);

    for (let index = 0; index < length; index += 1) {
      const aValue = a[index] || 0;
      const bValue = b[index] || 0;

      if (aValue !== bValue) {
        return aValue - bValue;
      }
    }

    return 0;
  }

  function getServedDemandUnits(seats, demand, seatUnits) {
    return CLASSES.reduce((total, cabinClass) => {
      return total + Math.min(seats[cabinClass], demand[cabinClass]) * seatUnits[cabinClass];
    }, 0);
  }

  function getDailyOverageUnits(seats, demand, seatUnits) {
    return CLASSES.reduce((total, cabinClass) => {
      return total + Math.max(0, seats[cabinClass] - demand[cabinClass]) * seatUnits[cabinClass];
    }, 0);
  }

  function multiplySeats(seats, multiplier) {
    return CLASSES.reduce((dailySeats, cabinClass) => {
      dailySeats[cabinClass] = seats[cabinClass] * multiplier;
      return dailySeats;
    }, {});
  }

  function getFlightsPerDay(routeDistance, speedKph, gameSpeedMultiplier = 1) {
    const effectiveSpeed = speedKph * gameSpeedMultiplier;
    const flightHours = routeDistance / effectiveSpeed;
    return Math.max(1, Math.floor(24 / flightHours));
  }

  function getGameSpeedMultiplier(value) {
    return value === 4 ? 4 : 1;
  }

  function getTripsToCoverDemand(seats, demand) {
    return CLASSES.reduce((maxTrips, cabinClass) => {
      if (demand[cabinClass] === 0) {
        return maxTrips;
      }

      if (seats[cabinClass] === 0) {
        return Infinity;
      }

      return Math.max(maxTrips, Math.ceil(demand[cabinClass] / seats[cabinClass]));
    }, 0);
  }

  function getAircraftSpeedKph(aircraft) {
    if (Number.isFinite(aircraft.speedKph) && aircraft.speedKph > 0) {
      return aircraft.speedKph;
    }

    return 820;
  }

  function isWithinBudget(aircraft, maxAircraftBudget) {
    if (maxAircraftBudget === null || maxAircraftBudget === undefined || maxAircraftBudget === "") {
      return true;
    }

    if (!Number.isFinite(maxAircraftBudget)) {
      return true;
    }

    return aircraft.price <= maxAircraftBudget;
  }

  function getDailyFuel(aircraft, routeDistance, flightsPerDay) {
    if (!Number.isFinite(aircraft.fuelPerKm)) {
      return NaN;
    }

    return aircraft.fuelPerKm * routeDistance * flightsPerDay;
  }

  function getDailyCo2(aircraft, routeDistance, flightsPerDay) {
    if (!Number.isFinite(aircraft.co2PerKm)) {
      return NaN;
    }

    return aircraft.co2PerKm * routeDistance * flightsPerDay;
  }

  function compareRecommendations(a, b) {
    const priorityComparison = comparePriorityUnmetRanks(
      a.configuration.priorityUnmetRanks,
      b.configuration.priorityUnmetRanks
    );

    if (priorityComparison !== 0) {
      return priorityComparison;
    }

    if (a.unmetDemandUnits !== b.unmetDemandUnits) {
      return a.unmetDemandUnits - b.unmetDemandUnits;
    }

    if (b.score !== a.score) {
      return b.score - a.score;
    }

    if (b.configuration.estimatedRevenue !== a.configuration.estimatedRevenue) {
      return b.configuration.estimatedRevenue - a.configuration.estimatedRevenue;
    }

    if (a.configuration.unusedCapacity !== b.configuration.unusedCapacity) {
      return a.configuration.unusedCapacity - b.configuration.unusedCapacity;
    }

    return a.aircraft.price - b.aircraft.price;
  }

  const api = {
    CLASSES,
    findBestConfigurations,
    recommendAircraft,
    compareConfigurations
  };

  global.SeatOptimizer = api;

  if (typeof module !== "undefined") {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
