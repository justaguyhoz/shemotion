# Events expression of interest

The Events listing now includes the homepage enquiry form beneath the event list, titled **Expression of Interest for an Upcoming Event**, with a **Register interest** button. The event/booking category is selected by default. The same fields, optional marketing consent, validation, notification delivery and Contacts administration are retained. The form also renders when there are no upcoming dates or event data cannot load.

Both forms now use one shared browser controller. Its API URL is root-relative (`/api/contact`) so it works on nested pages. Event enquiries identify `/events/` as their source while retaining first-touch marketing attribution. No contact API, database schema, booking behaviour or production records changed.

Submitting expresses interest and creates the existing contact/enquiry records. Ongoing event-email consent remains an explicit optional checkbox, unchecked by default. This change does not create a separate mailing system or book a place at an event.

Validation: 138 individual tests pass; production build and diff checks pass. Browser checks cover 320, 375, 390, 430, 768, 1024 and 1440px, required-field validation, failed delivery and retry, stable retry IDs, success and another enquiry, optional consent, Events source attribution, and homepage regression. All browser submissions are intercepted; no real email or production contact is created during testing.

[Desktop screenshot](events-form-1440.jpg) · [Mobile screenshot](events-form-375.jpg) · [Browser checks](checks.json)

Baseline: `e19cf799e395d4bc34da1fc248d5e127f5b78cdb`. Review branch: `codex/events-expression-of-interest`.

## Left-alignment correction

The Events page now uses left alignment for its heading, introduction, empty-state message, back link and expression-of-interest heading. The form button is positioned at the left on desktop as well as mobile. The correction is scoped to the Events listing page; homepage, event details and other public pages retain their styling.

Build and all 138 tests pass. Computed alignment and horizontal overflow checked at 320, 375, 390, 430, 768, 1024 and 1440px.

[Updated mobile page](events-left-375.jpg) · [Updated desktop page](events-left-1440.jpg)
