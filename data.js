/*
 * Snap & Quote sample data. Owner: Ryan.
 * Only Ryan edits this file; request changes from Ryan.
 * All customers, addresses and photos below are FAKE sample data.
 *
 * Exposed as window.SnapQuoteData.
 */
(function () {
  "use strict";

  // Company production rates. Minutes are for a 2-person crew, per unit.
  // Materials are cost per unit. Crew rate is the loaded cost per crew-hour.
  var rates = {
    crewHourlyRate: 95.0,        // USD per crew-hour, loaded
    marginPercent: 35,           // target margin on cost
    approvalLimit: 1500.0,       // quotes above this go to the owner for approval
    tasks: {
      mowing:           { label: "Mowing",            unit: "sq ft",   minutesPerUnit: 0.0025, materialPerUnit: 0.00 },
      edging:           { label: "Edging",            unit: "lin ft",  minutesPerUnit: 0.03,   materialPerUnit: 0.00 },
      mulchBeds:        { label: "Mulch beds",        unit: "sq ft",   minutesPerUnit: 0.02,   materialPerUnit: 0.85 },
      hedgeTrimming:    { label: "Hedge trimming",    unit: "lin ft",  minutesPerUnit: 0.12,   materialPerUnit: 0.00 },
      overgrowthClear:  { label: "Overgrowth clearing", unit: "sq ft", minutesPerUnit: 0.05,   materialPerUnit: 0.00 },
      leafCleanup:      { label: "Leaf cleanup",      unit: "sq ft",   minutesPerUnit: 0.004,  materialPerUnit: 0.00 }
    }
  };

  // Sample quotes. "aiSuggested" tasks came from the photo analysis.
  // "confidence" is the AI's confidence for that task, 0 to 1.
  var quotes = [
    {
      id: "Q-1001",
      status: "draft",
      customer: "Sample Customer A",
      address: "142 Maple Ridge Dr, Springfield",
      lawnSqFt: 6400,
      condition: "Overgrown",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Front beds" },
        { id: "p3", label: "Side hedge" },
        { id: "p4", label: "Back corner" }
      ],
      aiSuggested: [
        { taskType: "mulchBeds",       quantity: 320, confidence: 0.91 },
        { taskType: "hedgeTrimming",   quantity: 85,  confidence: 0.84 },
        { taskType: "overgrowthClear", quantity: 900, confidence: 0.72 },
        { taskType: "mowing",          quantity: 6400, confidence: 0.95 }
      ]
    },
    {
      id: "Q-1002",
      status: "draft",
      customer: "Sample Customer B",
      address: "58 Birch Lane, Springfield",
      lawnSqFt: 3100,
      condition: "Maintained",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Driveway edge" }
      ],
      aiSuggested: [
        { taskType: "mowing",      quantity: 3100, confidence: 0.97 },
        { taskType: "edging",      quantity: 210,  confidence: 0.88 },
        { taskType: "leafCleanup", quantity: 800,  confidence: 0.61 }
      ]
    },
    {
      id: "Q-1003",
      status: "needs-approval",
      customer: "Sample Customer C",
      address: "9 Cedar Court, Springfield",
      lawnSqFt: 12500,
      condition: "Heavy",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Long hedge row" },
        { id: "p3", label: "Back woods edge" },
        { id: "p4", label: "Mulch beds" },
        { id: "p5", label: "Gate area" }
      ],
      aiSuggested: [
        { taskType: "hedgeTrimming",   quantity: 240,   confidence: 0.79 },
        { taskType: "mulchBeds",       quantity: 600,   confidence: 0.86 },
        { taskType: "overgrowthClear", quantity: 1500,  confidence: 0.58 },
        { taskType: "mowing",          quantity: 12500, confidence: 0.93 },
        { taskType: "edging",          quantity: 340,   confidence: 0.82 }
      ]
    }
  ];

  window.SnapQuoteData = {
    rates: rates,
    quotes: quotes
  };
})();
