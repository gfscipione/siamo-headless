import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const directory = path.dirname(fileURLToPath(import.meta.url));
const localRequire = createRequire(import.meta.url);
function load(file, overrides = {}) {
  const loadedModule = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(path.join(directory, file), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(code, { module: loadedModule, exports: loadedModule.exports, require: localRequire, Buffer, URL,
    AbortController, setTimeout, clearTimeout, console: { info() {}, warn() {} }, ...overrides });
  return loadedModule.exports;
}
const validator = load("validateSubmission.ts");
const classifier = load("analyticsClassification.ts");
const template = load("emailTemplate.ts");
const file = { name: "plans.pdf", path: "fixture/plans.pdf", size: 10 * 1024 * 1024 };
const valid = {
  contactName: "  José Example  ", email: "user+home@example.invalid", phone: "+52 (984) 555 0100",
  venue: "Example address", projectType: "virtual", budgetVirtual: "800-2000",
  hasNoPlans: true, areas: { "area-bedroom": "1" }, referralSources: ["google"],
};
function fixture() {
  const calls = { smtp: 0, storage: 0, analytics: 0 };
  const handler = load("submit/route.ts", {
    process: { env: {
      SMTP_HOST: "smtp.example.invalid", SMTP_USER: "fixture", SMTP_PASS: "fixture",
      QUESTIONNAIRE_TO: "recipient@example.invalid", SUPABASE_URL: "https://storage.example.invalid",
      SUPABASE_SERVICE_ROLE_KEY: "fixture", SUPABASE_BUCKET: "fixture", INSIGHTS_SERVER_API_KEY: "fixture",
    } },
    require(id) {
      if (id === "../validateSubmission") return validator;
      if (id === "../analyticsClassification") return classifier;
      if (id === "../emailTemplate") return template;
      if (id === "node:crypto") return localRequire(id);
      if (id === "next/server") return { NextResponse: { json: (body, options = {}) => ({ body, status: options.status ?? 200 }) } };
      if (id === "@supabase/supabase-js") return { createClient: () => ({ storage: { from: () => ({
        createSignedUrl: async () => { calls.storage++; return { data: { signedUrl: "https://storage.example.invalid/plans.pdf" } }; },
      }) } }) };
      if (id === "nodemailer") return { createTransport: () => ({ sendMail: async () => { calls.smtp++; } }) };
      throw new Error(`Unexpected import: ${id}`);
    },
    fetch: async () => { calls.analytics++; return { ok: true, status: 200 }; },
  });
  return { calls, handler };
}
const request = body => new Request("https://site.example.invalid/api/questionnaire/submit", {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
});
const invalid = [
  ["empty object", {}], ["array", []], ["null", null], ["string", "text"], ["number", 1],
  ...["contactName", "email", "phone", "venue", "projectType", "budgetVirtual", "referralSources", "hasNoPlans"].map(key => {
    const body = { ...valid }; delete body[key]; return [`missing ${key}`, body];
  }),
  ["blank name", { ...valid, contactName: "   " }],
  ["invalid email", { ...valid, email: "not-an-email" }],
  ["email array", { ...valid, email: [valid.email] }],
  ["numeric phone", { ...valid, phone: 123 }],
  ["unknown phone country", { ...valid, phoneCountry: "+999" }],
  ["unknown service", { ...valid, projectType: "unknown" }],
  ["unknown budget", { ...valid, budgetVirtual: "unknown" }],
  ["empty referral", { ...valid, referralSources: [] }],
  ["unknown referral", { ...valid, referralSources: ["unknown"] }],
  ["referral type", { ...valid, referralSources: "google" }],
  ["boolean string", { ...valid, hasNoPlans: "true" }],
  ["no positive areas", { ...valid, areas: { "area-bedroom": "0" } }],
  ["negative area", { ...valid, areas: { "area-bedroom": "-1" } }],
  ["fractional area", { ...valid, areas: { "area-bedroom": "1.5" } }],
  ["area above ten", { ...valid, areas: { "area-bedroom": "11" } }],
  ["unknown area", { ...valid, areas: { unknown: "1" } }],
  ["array areas", { ...valid, areas: [] }],
  ["no plans", { ...valid, hasNoPlans: false, files: [] }],
  ["files object", { ...valid, files: {} }],
  ["too many files", { ...valid, files: Array(11).fill(file) }],
  ["file too large", { ...valid, files: [{ ...file, size: file.size + 1 }] }],
  ["negative size", { ...valid, files: [{ ...file, size: -1 }] }],
  ["size wrong type", { ...valid, files: [{ ...file, size: "10" }] }],
  ["missing file size", { ...valid, files: [{ name: file.name, path: file.path }] }],
  ["blank path", { ...valid, files: [{ ...file, path: " " }] }],
  ["blank filename", { ...valid, files: [{ ...file, name: " " }] }],
  ["notes wrong type", { ...valid, notes: [] }],
  ["missing full budget", { ...valid, projectType: "full-service", propertyStatus: ["completed"] }],
  ["missing property status", { ...valid, projectType: "full-service", budgetFull: "300k-plus" }],
  ["multiple property statuses", { ...valid, projectType: "full-service", budgetFull: "300k-plus", propertyStatus: ["completed", "other"] }],
  ["unknown property status", { ...valid, projectType: "full-service", budgetFull: "300k-plus", propertyStatus: ["unknown"] }],
];
for (const [name, body] of invalid) {
  test(`reject ${name} before any external effect`, async () => {
    const f = fixture(); const result = await f.handler.POST(request(body));
    assert.equal(result.status, 400); assert.equal(result.body.error, "Invalid payload.");
    assert.deepEqual(f.calls, { smtp: 0, storage: 0, analytics: 0 });
  });
}
for (const locale of ["en", "es"]) for (const projectType of ["virtual", "full-service"]) for (const hasNoPlans of [true, false]) {
  test(`accept ${locale} ${projectType} ${hasNoPlans ? "areas" : "plans"}`, async () => {
    const f = fixture(); const body = { ...valid, locale, projectType, hasNoPlans,
      budgetFull: projectType === "full-service" ? "300k-plus" : "",
      propertyStatus: projectType === "full-service" ? ["other"] : [], propertyStatusOther: "",
      areas: hasNoPlans ? { "area-bedroom": "10", "area-kitchen": "0" } : {},
      files: hasNoPlans ? [] : [file], notes: "", draw: "", submissionId: "fixture-submission",
    };
    const result = await f.handler.POST(request(body));
    assert.equal(result.status, 200); assert.equal(result.body.submission_id, "fixture-submission");
    assert.equal(result.body.submissionId, "fixture-submission");
    assert.deepEqual(f.calls, { smtp: 1, storage: hasNoPlans ? 0 : 1, analytics: 2 });
  });
}
test("ten files at metadata size limit are accepted; optional attribution is not required", async () => {
  const f = fixture(); const result = await f.handler.POST(request({ ...valid, hasNoPlans: false, files: Array(10).fill(file) }));
  assert.equal(result.status, 200); assert.deepEqual(f.calls, { smtp: 1, storage: 10, analytics: 2 });
});
test("normalization is pure and defaults the phone country", () => {
  const before = JSON.stringify(valid); const result = validator.validateSubmission(valid);
  assert.equal(result.ok, true); assert.equal(result.value.contactName, "José Example");
  assert.equal(result.value.phoneCountry, "+1"); assert.equal(JSON.stringify(valid), before);
});
test("malformed JSON and send-email alias reject without external effects", async () => {
  const f = fixture();
  const broken = await f.handler.POST(new Request("https://site.example.invalid/", { method: "POST", body: "{" }));
  assert.equal(broken.status, 400);
  const alias = load("send-email/route.ts", { require(id) {
    if (id === "../submit/route") return f.handler; throw new Error(id);
  } });
  assert.equal((await alias.POST(request({}))).status, 400);
  assert.deepEqual(f.calls, { smtp: 0, storage: 0, analytics: 0 });
});
