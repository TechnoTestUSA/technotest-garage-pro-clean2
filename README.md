# Techno Test Family Garage Pro

Clean deployment build for the Techno Test vehicle management app.

## Included in this version

- Country selection: USA, Israel, Other. Other behaves like USA.
- Separate language selection: Hebrew or English, independent of country.
- Full bilingual UI for the current app screens.
- Empty first-use flow, so every user starts with their own garage.
- Optional short demo flow with sample vehicles and guided explanations.
- My Profile screen.
- My Vehicles screen.
- Add Vehicle flow.
- Israel-only Appointments screen.
- Techno Test English logo in the top bar on every screen.
- Clicking the logo returns to the home dashboard from every screen.
- Next.js updated to 15.3.6.

## Deploy notes

Use Vercel with:

- Framework Preset: Next.js
- Install Command: `corepack enable && yarn install`
- Node.js Version: 20.x

Environment variables can remain as previously configured:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

This version is still frontend/local-storage based. Real SMS login requires the next step: connect Supabase Auth and Twilio OTP in code.
