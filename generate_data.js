const fs = require('fs');
const path = require('path');

// Years: 2021-2033
const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Geographies with their region grouping
const regions = {
  "North America": ["U.S.", "Canada"],
  "Europe": ["U.K.", "Germany", "Italy", "France", "Spain", "Russia", "Rest of Europe"],
  "Asia Pacific": ["China", "India", "Japan", "South Korea", "ASEAN", "Australia", "Rest of Asia Pacific"],
  "Latin America": ["Brazil", "Argentina", "Mexico", "Rest of Latin America"],
  "Middle East & Africa": ["GCC", "South Africa", "Rest of Middle East & Africa"]
};

// Segment definitions: flat segments use { name: share }, hierarchical use { name: { share, children: { ... } } }
const segmentTypes = {
  "By Battery Technology": {
    "Lithium-based Batteries": {
      share: 0.75,
      children: {
        "Lithium-Ion (Li-ion) Batteries": 0.45,
        "Lithium-Polymer (LiPo) Batteries": 0.25,
        "Solid-State Lithium Batteries": 0.15,
        "Others (Lithium-Fe (LiFe) Batteries, Lithium-Sulfur (Li-S) Batteries, etc.)": 0.15
      }
    },
    "Nickel-based Batteries": {
      share: 0.10,
      children: {
        "Nickel-Cadmium (NiCd) Batteries": 0.35,
        "Nickel-Metal Hydride (NiMH) Batteries": 0.65
      }
    },
    "Hydrogen Fuel Cell Hybrid": 0.08,
    "Others (Sodium Ion, etc.)": 0.07
  },
  "By Component": {
    "Battery Cells": 0.37,
    "Battery Management System (BMS)": 0.23,
    "Connectors & Wiring Systems": 0.11,
    "Battery Housing & Enclosures": 0.14,
    "Charging & Power Management Components": 0.15
  },
  "By Battery Capacity": {
    "Below 3000 mAh": 0.35,
    "3000 to 5000 mAh": 0.30,
    "5000 to 10000 mAh": 0.25,
    "Above 10000 mAh": 0.10
  },
  "By Drone Type": {
    "Fixed-wing Drones": 0.20,
    "Rotary-wing Drones": 0.65,
    "Hybrid VTOL (Vertical Take-Off and Landing) Drones": 0.15
  },
  "By End-use Industry": {
    "Military & Defense": 0.30,
    "Agriculture": 0.20,
    "Logistics & Delivery": 0.18,
    "Infrastructure Inspection & Surveying": 0.17,
    "Others (Media & Entertainment, Public Safety & Law Enforcement, etc.)": 0.15
  },
  "By Sales Channel": {
    "Aftermarket": 0.35,
    "OEMs": 0.65
  }
};

// Regional base values (USD Million) for 2021 - drone battery market
const regionBaseValues = {
  "North America": 800,
  "Europe": 600,
  "Asia Pacific": 900,
  "Latin America": 150,
  "Middle East & Africa": 100
};

const countryShares = {
  "North America": { "U.S.": 0.82, "Canada": 0.18 },
  "Europe": { "U.K.": 0.18, "Germany": 0.22, "Italy": 0.12, "France": 0.16, "Spain": 0.10, "Russia": 0.08, "Rest of Europe": 0.14 },
  "Asia Pacific": { "China": 0.28, "India": 0.12, "Japan": 0.25, "South Korea": 0.12, "ASEAN": 0.10, "Australia": 0.07, "Rest of Asia Pacific": 0.06 },
  "Latin America": { "Brazil": 0.45, "Argentina": 0.15, "Mexico": 0.25, "Rest of Latin America": 0.15 },
  "Middle East & Africa": { "GCC": 0.45, "South Africa": 0.25, "Rest of Middle East & Africa": 0.30 }
};

const regionGrowthRates = {
  "North America": 0.132,
  "Europe": 0.125,
  "Asia Pacific": 0.158,
  "Latin America": 0.138,
  "Middle East & Africa": 0.128
};

// Leaf segment growth multipliers (relative to regional base CAGR)
const segmentGrowthMultipliers = {
  "Lithium-Ion (Li-ion) Batteries": 1.05,
  "Lithium-Polymer (LiPo) Batteries": 1.08,
  "Solid-State Lithium Batteries": 1.18,
  "Others (Lithium-Fe (LiFe) Batteries, Lithium-Sulfur (Li-S) Batteries, etc.)": 1.12,
  "Nickel-Cadmium (NiCd) Batteries": 0.92,
  "Nickel-Metal Hydride (NiMH) Batteries": 0.95,
  "Hydrogen Fuel Cell Hybrid": 1.22,
  "Others (Sodium Ion, etc.)": 1.15,
  "Battery Cells": 1.02,
  "Battery Management System (BMS)": 1.10,
  "Connectors & Wiring Systems": 0.98,
  "Battery Housing & Enclosures": 1.05,
  "Charging & Power Management Components": 1.12,
  "Below 3000 mAh": 1.08,
  "3000 to 5000 mAh": 1.05,
  "5000 to 10000 mAh": 1.02,
  "Above 10000 mAh": 1.15,
  "Fixed-wing Drones": 1.10,
  "Rotary-wing Drones": 1.02,
  "Hybrid VTOL (Vertical Take-Off and Landing) Drones": 1.18,
  "Military & Defense": 1.05,
  "Agriculture": 1.15,
  "Logistics & Delivery": 1.20,
  "Infrastructure Inspection & Surveying": 1.12,
  "Others (Media & Entertainment, Public Safety & Law Enforcement, etc.)": 1.08,
  "Aftermarket": 1.05,
  "OEMs": 1.02
};

const volumePerMillionUSD = 520;

let seed = 42;
function seededRandom() {
  seed = (seed * 16807 + 0) % 2147483647;
  return (seed - 1) / 2147483646;
}

function addNoise(value, noiseLevel = 0.03) {
  return value * (1 + (seededRandom() - 0.5) * 2 * noiseLevel);
}

function roundTo1(val) {
  return Math.round(val * 10) / 10;
}

function roundToInt(val) {
  return Math.round(val);
}

function generateTimeSeries(baseValue, growthRate, roundFn) {
  const series = {};
  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const rawValue = baseValue * Math.pow(1 + growthRate, i);
    series[year] = roundFn(addNoise(rawValue));
  }
  return series;
}

function sumTimeSeries(seriesList, roundFn) {
  const result = {};
  for (const year of years) {
    let sum = 0;
    for (const series of seriesList) {
      sum += series[year] || 0;
    }
    result[year] = roundFn(sum);
  }
  return result;
}

function isHierarchicalNode(node) {
  return node && typeof node === 'object' && 'share' in node && 'children' in node;
}

function generateSegmentNode(node, baseValue, growthRate, roundFn) {
  if (isHierarchicalNode(node)) {
    const result = {};
    const childSeries = [];
    for (const [childName, childShare] of Object.entries(node.children)) {
      const childGrowth = growthRate * (segmentGrowthMultipliers[childName] || 1);
      const childBase = baseValue * node.share * childShare;
      const shareVariation = 1 + (seededRandom() - 0.5) * 0.08;
      const childData = generateTimeSeries(childBase * shareVariation, childGrowth, roundFn);
      result[childName] = childData;
      childSeries.push(childData);
    }
    const parentTotals = sumTimeSeries(childSeries, roundFn);
    for (const [year, val] of Object.entries(parentTotals)) {
      result[year] = val;
    }
    return result;
  }

  return {};
}

function generateFlatSegments(segments, baseValue, growthRate, roundFn) {
  const result = {};
  for (const [segName, share] of Object.entries(segments)) {
    const segGrowth = growthRate * (segmentGrowthMultipliers[segName] || 1);
    const segBase = baseValue * share;
    const shareVariation = 1 + (seededRandom() - 0.5) * 0.08;
    result[segName] = generateTimeSeries(segBase * shareVariation, segGrowth, roundFn);
  }
  return result;
}

function generateSegmentTypeData(segType, segDef, baseValue, growthRate, roundFn) {
  const result = {};
  for (const [name, node] of Object.entries(segDef)) {
    if (typeof node === 'number') {
      const segGrowth = growthRate * (segmentGrowthMultipliers[name] || 1);
      const segBase = baseValue * node;
      const shareVariation = 1 + (seededRandom() - 0.5) * 0.08;
      result[name] = generateTimeSeries(segBase * shareVariation, segGrowth, roundFn);
    } else if (isHierarchicalNode(node)) {
      const parentBase = baseValue * node.share;
      result[name] = generateSegmentNode(node, parentBase, growthRate, roundFn);
    }
  }
  return result;
}

function generateData(isVolume) {
  const data = {};
  const roundFn = isVolume ? roundToInt : roundTo1;
  const multiplier = isVolume ? volumePerMillionUSD : 1;

  for (const [regionName, countries] of Object.entries(regions)) {
    const regionBase = regionBaseValues[regionName] * multiplier;
    const regionGrowth = regionGrowthRates[regionName];

    data[regionName] = {};
    for (const [segType, segDef] of Object.entries(segmentTypes)) {
      data[regionName][segType] = generateSegmentTypeData(segType, segDef, regionBase, regionGrowth, roundFn);
    }

    data[regionName]["By Country"] = {};
    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.06;
      const countryBase = regionBase * cShare;
      const countryGrowth = regionGrowth * countryGrowthVariation;
      data[regionName]["By Country"][country] = generateTimeSeries(countryBase, countryGrowth, roundFn);
    }

    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      const countryBase = regionBase * cShare;
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.04;
      const countryGrowth = regionGrowth * countryGrowthVariation;

      data[country] = {};
      for (const [segType, segDef] of Object.entries(segmentTypes)) {
        data[country][segType] = generateSegmentTypeData(segType, segDef, countryBase, countryGrowth, roundFn);
      }
    }
  }

  return data;
}

function buildSegmentationStructure(segDef) {
  const result = {};
  for (const [name, node] of Object.entries(segDef)) {
    if (typeof node === 'number') {
      result[name] = {};
    } else if (isHierarchicalNode(node)) {
      result[name] = {};
      for (const childName of Object.keys(node.children)) {
        result[name][childName] = {};
      }
    }
  }
  return result;
}

function buildSegmentationAnalysis() {
  const analysis = { Global: {} };

  for (const [segType, segDef] of Object.entries(segmentTypes)) {
    analysis.Global[segType] = buildSegmentationStructure(segDef);
  }

  analysis.Global["By Region"] = {};
  for (const [region, countries] of Object.entries(regions)) {
    analysis.Global["By Region"][region] = {};
    for (const country of countries) {
      analysis.Global["By Region"][region][country] = {};
    }
  }

  return analysis;
}

seed = 42;
const valueData = generateData(false);
seed = 7777;
const volumeData = generateData(true);

const outDir = path.join(__dirname, 'public', 'data');
fs.writeFileSync(path.join(outDir, 'value.json'), JSON.stringify(valueData, null, 2));
fs.writeFileSync(path.join(outDir, 'volume.json'), JSON.stringify(volumeData, null, 2));
fs.writeFileSync(path.join(outDir, 'segmentation_analysis.json'), JSON.stringify(buildSegmentationAnalysis(), null, 2));

console.log('Generated value.json, volume.json, and segmentation_analysis.json successfully');
console.log('Value geographies:', Object.keys(valueData).length);
console.log('Segment types:', Object.keys(valueData['North America']).filter(k => k !== 'By Country'));
console.log('Sample - North America, By Battery Technology keys:', Object.keys(valueData['North America']['By Battery Technology']));
