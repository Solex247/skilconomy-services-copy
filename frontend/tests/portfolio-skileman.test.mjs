import test from "node:test";
import assert from "node:assert/strict";

// Import modules to verify data integrity and governance rules
import {
  SKILEMAN_CONFIG,
  SKILEMAN_PRODUCT_AREAS,
  SKILEMAN_PROBLEM_AREAS,
  SKILEMAN_ROADMAP,
} from "../lib/config/skileman-config.ts";

import {
  PORTFOLIO_CATEGORY_FILTERS,
  FEATURED_CASE_STUDY,
  SAMPLE_CASE_STUDIES,
  getAllCaseStudies,
  getCaseStudyBySlug,
  getMoreCaseStudies,
  PORTFOLIO_CONFIG,
} from "../lib/data/portfolio-data.ts";

test("Skileman Governance: Default status is non-live (Variant A)", () => {
  assert.notEqual(SKILEMAN_CONFIG.status, "live", "Default status must not be live without approval");
  assert.equal(SKILEMAN_CONFIG.liveUrl, null, "Default live URL must be null");
  assert.ok(SKILEMAN_CONFIG.visionStatement.includes("3 Billion"), "Aspirational vision statement present");
  assert.ok(SKILEMAN_CONFIG.supportingCopy.includes("[PENDING:"), "Supporting copy tagged pending");
});

test("Skileman Governance: 9 planned product areas are strictly flagged 'Planned'", () => {
  assert.equal(SKILEMAN_PRODUCT_AREAS.length, 9, "Must contain exactly 9 planned product areas");

  const expectedNames = [
    "Booking",
    "SkilLearn",
    "Employment",
    "Live Contracts",
    "Communities",
    "Social",
    "Commerce",
    "Advertising",
    "Professional Discovery",
  ];

  for (const name of expectedNames) {
    const item = SKILEMAN_PRODUCT_AREAS.find((p) => p.name.tocapitalize() === name.tocapitalize());
    assert.ok(item, `Product area '${name}' must be defined`);
    assert.equal(item.badge, "Planned", `Product area '${name}' must be badged 'Planned'`);
    assert.ok(item.description.includes("[PENDING:"), `Product area '${name}' description must be pending`);
  }
});

test("Skileman Governance: 3 problem areas and 4 roadmap milestones", () => {
  assert.equal(SKILEMAN_PROBLEM_AREAS.length, 3, "Must define 3 problem areas");
  assert.equal(SKILEMAN_ROADMAP.length, 4, "Must define 4 milestone steps");

  for (const m of SKILEMAN_ROADMAP) {
    assert.equal(m.statusText, "[PENDING]", `Milestone ${m.number} must be tagged [PENDING]`);
  }
});

test("Portfolio Governance: Filter taxonomy matches approved services", () => {
  const filterKeys = PORTFOLIO_CATEGORY_FILTERS.map((f) => f.key);
  assert.ok(filterKeys.includes("all"), "Filter bar must contain 'all'");
  assert.ok(filterKeys.includes("frontend"), "Filter bar must include frontend");
  assert.ok(filterKeys.includes("backend"), "Filter bar must include backend");
  assert.ok(filterKeys.includes("design"), "Filter bar must include design");
  assert.ok(filterKeys.includes("cloud"), "Filter bar must include cloud");
});

test("Portfolio Governance: Demonstration cards are strictly flagged as sample", () => {
  assert.equal(FEATURED_CASE_STUDY.isSample, true, "Demonstration featured study must have isSample: true");
  for (const study of SAMPLE_CASE_STUDIES) {
    assert.equal(study.isSample, true, `Case study ${study.slug} must have isSample: true`);
  }
});

test("Portfolio Governance: Confidential client variant does not expose identity", () => {
  const confidential = SAMPLE_CASE_STUDIES.find((s) => s.isConfidential);
  assert.ok(confidential, "At least one confidential client demonstration must exist");
  assert.equal(confidential.client, "Confidential client", "Client name must be masked");
});

test("Portfolio Helpers: Slug lookup, exclusion, and empty state", () => {
  const found = getCaseStudyBySlug("sample-fincloud-platform");
  assert.ok(found, "Featured study must be retrievable by slug");
  assert.equal(found.slug, "sample-fincloud-platform");

  const notFound = getCaseStudyBySlug("non-existent-case-study");
  assert.equal(notFound, undefined, "Non-existent study must return undefined");

  const more = getMoreCaseStudies("sample-fincloud-platform", 3);
  assert.equal(more.length, 3, "getMoreCaseStudies must return requested count");
  assert.ok(!more.some((m) => m.slug === "sample-fincloud-platform"), "Must exclude current slug");
});
