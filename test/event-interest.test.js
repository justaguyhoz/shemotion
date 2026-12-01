import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { onRequestGet } from "../functions/events/index.js";
import { renderEventInterestForm } from "../shared/event-interest-form.js";
import { sendContactEnquiry } from "../contact-form.js";
import { processContactRequest } from "../functions/api/contact.js";
import { MemoryContactsDb } from "./helpers/memory-contacts-db.js";

test("Events keeps a usable interest form when no dates exist or the listing cannot load", async () => {
  for (const broken of [false, true]) {
    const env = { DB: { prepare() { if (broken) throw new Error("Unavailable"); return { all: async () => ({ results: [] }) }; } } };
    const response = await onRequestGet({ env });
    const html = await response.text();
    assert.equal(response.status, broken ? 500 : 200);
    assert.match(html, /Expression of Interest <em>for an Upcoming Event<\/em>/);
    assert.equal((html.match(/data-contact-form/g) || []).length, 1);
    assert.match(html, /data-source-path="\/events\/"/);
    assert.match(html, /<option selected>Upcoming event or booking<\/option>/);
    assert.match(html, /type="submit">Register interest/);
    assert.match(html, /rel="canonical" href="https:\/\/shemotion.com.au\/events\/"/);
  }
});

test("Events duplicates all homepage fields without preselecting marketing consent", async () => {
  const homepage = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const homeForm = homepage.match(/<form class="contact-form"[\s\S]*?<\/form>/)[0];
  const fields = (html) => [...html.matchAll(/<(?:input|select|textarea)\b[^>]*name="([^"]+)"/g)].map(match => match[1]).sort();
  const rendered = renderEventInterestForm();
  assert.deepEqual(fields(rendered), fields(homeForm));
  assert.doesNotMatch(rendered, /<input[^>]*name="marketingConsent"[^>]*checked/);
  assert.match(rendered, /data-contact-success[^>]*hidden/);
});

test("shared form posts to the root API on nested routes and preserves delivery errors", async () => {
  const payload = { message: "Register my interest" };
  await sendContactEnquiry(payload, async (url, options) => {
    assert.equal(url, "/api/contact");
    assert.deepEqual(JSON.parse(options.body), payload);
    return Response.json({ ok: true });
  });
  await assert.rejects(sendContactEnquiry(payload, async () => Response.json({ ok: false, error: "Please retry" }, { status: 502 })), /Please retry/);
});

test("event interest reaches the existing contact list and notification with explicit consent only", async () => {
  for (const marketingConsent of [false, true]) {
    const DB = new MemoryContactsDb(); let sent;
    const request = new Request("https://shemotion.com.au/api/contact", {
      method: "POST", headers: { "Content-Type": "application/json", Origin: "https://shemotion.com.au" },
      body: JSON.stringify({ name: "Test Visitor", email: "test@example.com", phone: "", interestCategory: "Upcoming event or booking", message: "Interested in a future event", sourcePath: "/events/", marketingConsent, submissionId: "55555555-5555-4555-8555-555555555555" }),
    });
    const response = await processContactRequest({ request, env: { DB, CONTACT_WEBHOOK_URL: "https://script.google.com/macros/s/example/exec", CONTACT_WEBHOOK_TOKEN: "c".repeat(32) } }, async (_, options) => {
      sent = JSON.parse(options.body);
      return Response.json({ ok: true, action: "contact_submit" });
    });
    assert.equal(response.status, 200);
    assert.equal(DB.contacts.length, 1);
    assert.equal(DB.enquiries[0].source_url, "https://shemotion.com.au/events/");
    assert.equal(DB.consents.length, marketingConsent ? 1 : 0);
    assert.equal(sent.payload.websiteSource, "https://shemotion.com.au/events/");
    assert.equal(sent.payload.interestCategory, "Upcoming event or booking");
  }
});
