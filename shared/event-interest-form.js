// Reuses the homepage form fields and the shared contact-form.js controller.
export function renderEventInterestForm() {
  return `<section class="contact section-pad" id="event-interest" aria-labelledby="event-interest-title">
        <div class="contact-shell">
          <div class="contact-intro">
            <h2 id="event-interest-title">Expression of Interest <em>for an Upcoming Event</em></h2>
            <p>Interested in joining a future Shemotion experience? Leave your details and Katty will be in touch about upcoming dates. For ongoing event updates, you can also choose the optional email subscription below.</p>
          </div>

          <div class="contact-card">
            <form class="contact-form" data-contact-form data-source-path="/events/" novalidate>
              <div class="contact-form-grid">
                <label>
                  <span>Name</span>
                  <input name="name" autocomplete="name" maxlength="120" required>
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autocomplete="email" maxlength="254" required>
                </label>
                <label>
                  <span>Phone <small>Optional</small></span>
                  <input name="phone" type="tel" autocomplete="tel" maxlength="60">
                </label>
                <label>
                  <span>What can we help with?</span>
                  <select name="interestCategory" required>
                    <option value="">Choose an option</option>
                    <option selected>Upcoming event or booking</option>
                    <option>Private group or retreat</option>
                    <option>Workplace or organisation</option>
                    <option>Event, conference or venue</option>
                    <option>Media or interview</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label class="contact-message-field">
                  <span>Message</span>
                  <textarea name="message" placeholder="Tell us which event or location interests you." rows="3" maxlength="5000" required></textarea>
                </label>
              </div>
              <label class="contact-consent">
                <input name="marketingConsent" type="checkbox" value="yes">
                <span>Yes, I'd like to hear about upcoming Shemotion events and experiences. <small>Optional</small></span>
              </label>
              <p class="contact-form-status" data-contact-status role="status" aria-live="polite"></p>
              <button class="button contact-submit" type="submit">Register interest</button>
            </form>

            <div class="contact-success" data-contact-success role="status" tabindex="-1" hidden>
              <p class="eyebrow">Interest registered</p>
              <h3>Thank you for your interest.</h3>
              <p>Your expression of interest is with Katty. She will contact you at the email address you provided about upcoming event details.</p>
              <button class="button button-ghost" type="button" data-contact-another>Register another interest</button>
            </div>

          </div>
        </div>
      </section>`;
}
