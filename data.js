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
  // Under 0.70 shows as "check this" on review.html and price.html.
  // Mix: 5 draft, 2 needs-approval, 2 sent, 1 approved.
  // Q-1003, Q-1008 and Q-1010 come out over the $1,500 approval limit.
  // Q-1001 stays first: pages open quotes[0] by default.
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
        { taskType: "mulchBeds",          quantity: 320,   confidence: 0.91 },
        { taskType: "hedgeTrimming",      quantity: 85,    confidence: 0.84 },
        { taskType: "overgrowthClear",    quantity: 900,   confidence: 0.66 },
        { taskType: "mowing",             quantity: 6400,  confidence: 0.95 }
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
        { taskType: "mowing",             quantity: 3100,  confidence: 0.97 },
        { taskType: "edging",             quantity: 210,   confidence: 0.88 },
        { taskType: "leafCleanup",        quantity: 800,   confidence: 0.61 }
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
        { taskType: "hedgeTrimming",      quantity: 240,   confidence: 0.79 },
        { taskType: "mulchBeds",          quantity: 1150,  confidence: 0.86 },
        { taskType: "overgrowthClear",    quantity: 1500,  confidence: 0.58 },
        { taskType: "mowing",             quantity: 12500, confidence: 0.93 },
        { taskType: "edging",             quantity: 340,   confidence: 0.82 },
        { taskType: "leafCleanup",        quantity: 4000,  confidence: 0.64 }
      ]
    },
    {
      id: "Q-1004",
      status: "draft",
      customer: "Sample Customer D",
      address: "27 Willow Bend Rd, Springfield",
      lawnSqFt: 4800,
      condition: "Maintained",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Walkway edge" },
        { id: "p3", label: "Front beds" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 4800,  confidence: 0.96 },
        { taskType: "edging",             quantity: 260,   confidence: 0.90 },
        { taskType: "mulchBeds",          quantity: 180,   confidence: 0.83 },
        { taskType: "hedgeTrimming",      quantity: 40,    confidence: 0.67 }
      ]
    },
    {
      id: "Q-1005",
      status: "draft",
      customer: "Sample Customer E",
      address: "310 Elm Street, Springfield",
      lawnSqFt: 2500,
      condition: "Maintained",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Sidewalk edge" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 2500,  confidence: 0.97 },
        { taskType: "edging",             quantity: 150,   confidence: 0.92 }
      ]
    },
    {
      id: "Q-1006",
      status: "sent",
      customer: "Sample Customer F",
      address: "84 Oak Hollow Way, Springfield",
      lawnSqFt: 7200,
      condition: "Overgrown",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Side yard" },
        { id: "p3", label: "Hedge row" },
        { id: "p4", label: "Back fence line" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 7200,  confidence: 0.94 },
        { taskType: "edging",             quantity: 310,   confidence: 0.87 },
        { taskType: "hedgeTrimming",      quantity: 120,   confidence: 0.85 },
        { taskType: "overgrowthClear",    quantity: 600,   confidence: 0.62 }
      ]
    },
    {
      id: "Q-1007",
      status: "draft",
      customer: "Sample Customer G",
      address: "16 Pinecrest Trail, Springfield",
      lawnSqFt: 9000,
      condition: "Heavy",
      photos: [
        { id: "p1", label: "Back lawn" },
        { id: "p2", label: "Overgrown slope" },
        { id: "p3", label: "Leaf piles" },
        { id: "p4", label: "Side hedge" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 9000,  confidence: 0.90 },
        { taskType: "overgrowthClear",    quantity: 1800,  confidence: 0.55 },
        { taskType: "leafCleanup",        quantity: 3500,  confidence: 0.59 },
        { taskType: "hedgeTrimming",      quantity: 60,    confidence: 0.81 }
      ]
    },
    {
      id: "Q-1008",
      status: "needs-approval",
      customer: "Sample Customer H",
      address: "2 Hawthorne Estates Dr, Springfield",
      lawnSqFt: 15000,
      condition: "Overgrown",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Back lawn" },
        { id: "p3", label: "Island beds" },
        { id: "p4", label: "Hedge row" },
        { id: "p5", label: "Driveway edge" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 15000, confidence: 0.95 },
        { taskType: "mulchBeds",          quantity: 1250,  confidence: 0.88 },
        { taskType: "hedgeTrimming",      quantity: 200,   confidence: 0.84 },
        { taskType: "edging",             quantity: 420,   confidence: 0.86 },
        { taskType: "leafCleanup",        quantity: 2500,  confidence: 0.68 }
      ]
    },
    {
      id: "Q-1009",
      status: "sent",
      customer: "Sample Customer I",
      address: "71 Aspen Circle, Springfield",
      lawnSqFt: 5600,
      condition: "Maintained",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Patio beds" },
        { id: "p3", label: "Curb edge" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 5600,  confidence: 0.96 },
        { taskType: "edging",             quantity: 240,   confidence: 0.91 },
        { taskType: "mulchBeds",          quantity: 250,   confidence: 0.89 }
      ]
    },
    {
      id: "Q-1010",
      status: "approved",
      customer: "Sample Customer J",
      address: "45 Sycamore Ridge Rd, Springfield",
      lawnSqFt: 11000,
      condition: "Overgrown",
      photos: [
        { id: "p1", label: "Front lawn" },
        { id: "p2", label: "Back lawn" },
        { id: "p3", label: "Foundation beds" },
        { id: "p4", label: "Hedge row" },
        { id: "p5", label: "Fence line" }
      ],
      aiSuggested: [
        { taskType: "mowing",             quantity: 11000, confidence: 0.94 },
        { taskType: "mulchBeds",          quantity: 1200,  confidence: 0.87 },
        { taskType: "hedgeTrimming",      quantity: 260,   confidence: 0.82 },
        { taskType: "edging",             quantity: 380,   confidence: 0.85 },
        { taskType: "overgrowthClear",    quantity: 700,   confidence: 0.69 }
      ]
    }
  ];

  window.SnapQuoteData = {
    rates: rates,
    quotes: quotes
  };
})();
