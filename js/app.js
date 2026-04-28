(function attachApp(global) {
  const form = document.getElementById("calculatorForm");
  const bestRevenue = document.getElementById("bestRevenue");
  const messageArea = document.getElementById("messageArea");
  const resultCount = document.getElementById("resultCount");
  const resultsList = document.getElementById("resultsList");
  const aircraftDataSummary = document.getElementById("aircraftDataSummary");

  const { recommendAircraft } = global.SeatOptimizer;
  const { validateCalculatorInput } = global.SeatValidation;
  const { formatNumber, formatPercent } = global.SeatCalcUtils;

  if (aircraftDataSummary && Array.isArray(global.AircraftData)) {
    aircraftDataSummary.textContent = `Using ${global.AircraftData.length} passenger aircraft from the local CSV.`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });

  form.addEventListener("reset", () => {
    window.setTimeout(resetResults, 0);
  });

  function calculate() {
    const input = readInput();
    const validation = validateCalculatorInput(input);

    if (!validation.valid) {
      renderMessage(validation.errors.join(" "), true);
      renderResults([]);
      return;
    }

    const results = recommendAircraft(input);

    if (results.length === 0) {
      renderMessage(
        "No suitable aircraft found. Try a shorter route distance, higher budget, or different operating classes.",
        true
      );
      renderResults([]);
      return;
    }

    renderMessage("", false);
    renderResults(results);
  }

  function readInput() {
    const rawDemand = getRawDemand();
    const operatedClasses = {
      economy: readChecked("operateEconomy"),
      business: readChecked("operateBusiness"),
      first: readChecked("operateFirst")
    };

    return {
      routeDistance: readInteger("routeDistance"),
      maxAircraftBudget: readOptionalBudgetMillions("maxAircraftBudget"),
      gameSpeedMultiplier: readNumber("gameSpeedMultiplier"),
      resultLimit: 10,
      demand: getOperatedDemand(rawDemand, operatedClasses),
      rawDemand,
      operatedClasses,
      preferences: {
        preferLowFuel: readChecked("preferLowFuel"),
        preferLowCo2: readChecked("preferLowCo2"),
        classPriority: readString("classPriority")
      },
      seatUnits: {
        economy: readNumber("economyUnit"),
        business: readNumber("businessUnit"),
        first: readNumber("firstUnit")
      },
      aircraft: global.AircraftData
    };
  }

  function readInteger(id) {
    const value = Number(document.getElementById(id).value);
    return Number.isFinite(value) ? value : NaN;
  }

  function readNumber(id) {
    return Number(document.getElementById(id).value);
  }

  function readString(id) {
    return document.getElementById(id).value;
  }

  function readOptionalBudgetMillions(id) {
    const value = document.getElementById(id).value.trim();
    if (value === "") return null;

    const number = Number(value);
    return Number.isFinite(number) ? number * 1000000 : NaN;
  }

  function readChecked(id) {
    return document.getElementById(id).checked;
  }

  function getRawDemand() {
    return {
      economy: readInteger("economyDemand"),
      business: readInteger("businessDemand"),
      first: readInteger("firstDemand")
    };
  }

  function getOperatedDemand(rawDemand, operatedClasses) {
    return {
      economy: operatedClasses.economy ? rawDemand.economy : 0,
      business: operatedClasses.business ? rawDemand.business : 0,
      first: operatedClasses.first ? rawDemand.first : 0
    };
  }

  function renderResults(results) {
    resultsList.innerHTML = "";
    resultCount.textContent = `${results.length} ${results.length === 1 ? "result" : "results"}`;
    bestRevenue.textContent = results[0] ? formatPercent(results[0].score) : "0%";

    if (results.length === 0) {
      resultsList.hidden = true;
      return;
    }

    const fragment = document.createDocumentFragment();

    results.forEach((result) => {
      fragment.appendChild(buildResultCard(result));
    });

    resultsList.appendChild(fragment);
    resultsList.hidden = false;
  }

  function renderMessage(message, isError) {
    messageArea.textContent = message;
    messageArea.hidden = message.length === 0;
    messageArea.classList.toggle("error", isError);
  }

  function resetResults() {
    renderMessage("Enter route distance and class demand, then find aircraft.", false);
    renderResults([]);
  }

  function buildResultCard(result) {
    const card = document.createElement("article");
    card.className = "result-card";
    card.innerHTML = `
      <div class="result-card-header">
        <div>
          <span class="rank-badge">#${result.rank}</span>
          <h3>${result.aircraft.manufacturer} ${result.aircraft.model}</h3>
        </div>
        <div class="score-block">
          <span>Match score</span>
          <strong>${formatPercent(result.score)}</strong>
        </div>
      </div>

      <div class="metric-grid">
        ${buildMetric("Flights / 24h", formatNumber(result.flightsPerDay, 0))}
        ${buildMetric("Game speed", `${formatNumber(result.gameSpeedMultiplier, 0)}x`)}
        ${buildMetric("Aircraft capacity", formatNumber(result.aircraft.capacity, 0))}
        ${buildMetric("Unused / flight", formatNumber(result.configuration.unusedCapacity, 0))}
        ${buildMetric("Trips to cover demand", formatNumber(result.tripsToCoverDemand, 0))}
      </div>

      <div class="class-breakdown" aria-label="Cabin class recommendation">
        <div class="class-breakdown-header">
          <span>Class</span>
          <span>Recommended config</span>
          <span>Per 24h</span>
          <span>Unmet daily</span>
        </div>
        ${buildClassRow("Economy", result.configuration.seats.economy, result.dailySeats.economy, result.unmetDemand.economy)}
        ${buildClassRow("Business", result.configuration.seats.business, result.dailySeats.business, result.unmetDemand.business)}
        ${buildClassRow("First", result.configuration.seats.first, result.dailySeats.first, result.unmetDemand.first)}
      </div>
    `;

    return card;
  }

  function buildMetric(label, value) {
    return `
      <div class="metric">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `;
  }

  function buildClassRow(label, perFlight, perDay, unmet) {
    const unmetClass = unmet > 0 ? "unmet-value" : "";

    return `
      <div class="class-row">
        <strong>${label}</strong>
        <span data-label="Recommended config">${formatNumber(perFlight, 0)}</span>
        <span data-label="Per 24h">${formatNumber(perDay, 0)}</span>
        <span data-label="Unmet daily" class="${unmetClass}">${formatNumber(unmet, 0)}</span>
      </div>
    `;
  }
})(window);
