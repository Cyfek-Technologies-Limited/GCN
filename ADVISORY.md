# GCN Advisory enquiry connection

Set `GCN_ADVISORY_CRM_WEBHOOK_URL` and `GCN_ADVISORY_CRM_WEBHOOK_TOKEN` as server environment variables. The URL must be a trusted HTTPS endpoint that accepts a JSON POST with a bearer token.

The payload contains `fullName`, `email`, `company`, `website`, `jobTitle`, `businessSize`, `whatsapp`, `individualServices`, `needs`, and `services` (an array of service IDs). Configure the receiving workflow to save the enquiry in the CRM, notify GCN, and queue the visitor confirmation email. Return a successful HTTP status with JSON `{"saved":true}` only after the enquiry is saved and the notifications are queued.

The website displays the confirmation dialog after that acknowledgement. Keep the webhook token in the server environment.
