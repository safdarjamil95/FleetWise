(function attachValidation(global) {
  const CLASSES = ["economy", "business", "first"];

  function validateCalculatorInput(input) {
    const errors = [];

    if (!isPositiveInteger(input.routeDistance)) {
      errors.push("Enter a route distance greater than 0.");
    }

    if (input.maxAircraftBudget !== null && !isNonNegativeNumber(input.maxAircraftBudget)) {
      errors.push("Max aircraft budget must be 0 or greater.");
    }

    if (![1, 4].includes(input.gameSpeedMultiplier)) {
      errors.push("Select a valid game speed.");
    }

    if (!["balanced", "premium", "first", "business"].includes(input.preferences.classPriority)) {
      errors.push("Select a valid class priority.");
    }

    CLASSES.forEach((cabinClass) => {
      const label = getClassLabel(cabinClass);

      if (!isNonNegativeInteger(input.rawDemand[cabinClass])) {
        errors.push(`${label} demand must be 0 or greater.`);
      }
      if (!isPositiveNumber(input.seatUnits[cabinClass])) {
        errors.push(`${label} seat units must be greater than 0.`);
      }
    });

    const operatedClasses = CLASSES.filter((cabinClass) => input.operatedClasses[cabinClass]);

    if (operatedClasses.length === 0) {
      errors.push("Select at least one operating cabin class.");
    }

    const hasDemand = CLASSES.some((cabinClass) => input.demand[cabinClass] > 0);

    if (!hasDemand) {
      errors.push("Enter demand for at least one selected operating class.");
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  function isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0;
  }

  function isNonNegativeInteger(value) {
    return Number.isInteger(value) && value >= 0;
  }

  function isNonNegativeNumber(value) {
    return Number.isFinite(value) && value >= 0;
  }

  function isPositiveNumber(value) {
    return Number.isFinite(value) && value > 0;
  }

  function getClassLabel(cabinClass) {
    return {
      economy: "Economy",
      business: "Business",
      first: "First Class"
    }[cabinClass];
  }

  const api = {
    validateCalculatorInput
  };

  global.SeatValidation = api;

  if (typeof module !== "undefined") {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
