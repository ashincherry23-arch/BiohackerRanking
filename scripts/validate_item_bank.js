const fs = require("fs");
const path = require("path");

const DIMENSIONS = [
  "risk_tolerance",
  "intervention_aggressiveness",
  "evidence_threshold",
  "mechanism_confidence",
  "data_orientation",
  "medical_supervision",
  "experiment_discipline",
  "reversibility_preference",
  "commercial_skepticism",
  "frontier_curiosity",
];

const BANNED_PHRASES = [
  "完全没有风险",
  "一定正确",
  "永远不需要医生",
  "只要感觉好就行",
  "所有人都应该",
];

const EXPECTED_INTERESTS = new Set([
  "MITO",
  "GLUCOSE",
  "HRV_SLEEP",
  "CARDIO",
  "TRAINING",
  "GUT",
  "EASTERN",
  "FRONTIER",
  "SKIN_AGE",
  "DATA",
]);

const filePath = path.join(__dirname, "..", "data", "item_bank.json");
const bank = JSON.parse(fs.readFileSync(filePath, "utf8"));
const errors = [];

function fail(message) {
  errors.push(message);
}

function optionKeys(item) {
  return item.options ? Object.keys(item.options).sort().join("") : "";
}

function assertCount(label, actual, expected) {
  if (actual !== expected) {
    fail(`${label}: expected ${expected}, got ${actual}`);
  }
}

if (!Array.isArray(bank.items)) {
  fail("items must be an array");
}

const items = bank.items || [];
const ids = new Set();
items.forEach((item) => {
  if (!item.id) fail("item missing id");
  if (ids.has(item.id)) fail(`duplicate id: ${item.id}`);
  ids.add(item.id);

  if (optionKeys(item) !== "ABCD") {
    fail(`${item.id}: options must contain exactly A, B, C, D`);
  }

  const text = JSON.stringify(item);
  BANNED_PHRASES.forEach((phrase) => {
    if (text.includes(phrase)) {
      fail(`${item.id}: banned weak distractor phrase found: ${phrase}`);
    }
  });

  if (item.type === "decision") {
    if (Object.prototype.hasOwnProperty.call(item, "answer") && item.answer !== null) {
      fail(`${item.id}: decision item must not have a non-null answer`);
    }
    if (!item.option_effects) {
      fail(`${item.id}: decision item missing option_effects`);
      return;
    }
    ["A", "B", "C", "D"].forEach((key) => {
      const effects = item.option_effects[key];
      if (!effects) {
        fail(`${item.id}: missing option_effects.${key}`);
        return;
      }
      DIMENSIONS.forEach((dimension) => {
        const value = effects[dimension];
        if (typeof value !== "number" || value < 0 || value > 100) {
          fail(`${item.id}: ${key}.${dimension} must be a number between 0 and 100`);
        }
      });
      Object.keys(effects).forEach((dimension) => {
        if (!DIMENSIONS.includes(dimension)) {
          fail(`${item.id}: unknown dimension ${dimension}`);
        }
      });
    });
  } else if (item.type === "interest") {
    if (!item.interest_map) {
      fail(`${item.id}: interest item missing interest_map`);
      return;
    }
    ["A", "B", "C", "D"].forEach((key) => {
      const topics = item.interest_map[key];
      if (!Array.isArray(topics) || topics.length === 0) {
        fail(`${item.id}: interest_map.${key} must be a non-empty array`);
        return;
      }
      topics.forEach((topic) => {
        if (!EXPECTED_INTERESTS.has(topic)) {
          fail(`${item.id}: unknown interest topic ${topic}`);
        }
      });
    });
  } else {
    fail(`${item.id}: unknown type ${item.type}`);
  }
});

const decisionItems = items.filter((item) => item.type === "decision");
const interestItems = items.filter((item) => item.type === "interest");
const discussionItems = decisionItems.filter((item) => item.discussion);
const redlineItems = decisionItems.filter((item) => item.redline);

assertCount("total item count", items.length, 150);
assertCount("decision item count", decisionItems.length, 126);
assertCount("interest item count", interestItems.length, 24);

if (discussionItems.length < 20) {
  fail(`discussion item count must be >= 20, got ${discussionItems.length}`);
}

if (redlineItems.length < 20) {
  fail(`redline item count must be >= 20, got ${redlineItems.length}`);
}

const trialIds = bank.trial_item_ids || bank.metadata?.modes?.trial?.fixed_item_ids || [];
assertCount("trial fixed ids count", trialIds.length, 36);

const missingTrialIds = trialIds.filter((id) => !ids.has(id));
if (missingTrialIds.length) {
  fail(`trial ids missing from bank: ${missingTrialIds.join(", ")}`);
}

const trialItems = trialIds.map((id) => items.find((item) => item.id === id)).filter(Boolean);
assertCount("trial decision count", trialItems.filter((item) => item.type === "decision").length, 30);
assertCount("trial interest count", trialItems.filter((item) => item.type === "interest").length, 6);

const trialDiscussionCount = trialItems.filter((item) => item.discussion).length;
if (trialDiscussionCount < 3) {
  fail(`trial discussion item count must be >= 3, got ${trialDiscussionCount}`);
}

if (errors.length) {
  console.error(`Item bank validation failed with ${errors.length} error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("Item bank validation passed.");
console.log(`Items: ${items.length}; decision: ${decisionItems.length}; interest: ${interestItems.length}; discussion: ${discussionItems.length}; redline: ${redlineItems.length}; trial: ${trialIds.length}`);
