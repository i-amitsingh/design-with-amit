import type { Project } from "./projects";

export const aerovia: Project = {
  slug: "aerovia",
  title: "AeroVia",
  subtitle: "When is a flight actually confirmed?",
  description: "A booking platform for scheduled flights and private charters. Travellers can compare fares, request an aircraft and track what happens after they pay.",
  demo: {
    url: "https://aerovia-preview.netlify.app/",
    note: "Frontend on Netlify · API on Render. Flights and payments are simulated. Use fictional passenger details.",
  },
  image: "/works/aerovia/planner.jpg",
  imageAlt: "AeroVia trip planner with a Bengaluru to New Delhi flight selected",
  codeLinks: [
    { label: "GitHub repository", url: "https://github.com/i-amitsingh/Aerovia" },
    { label: "Project guide", url: "https://github.com/i-amitsingh/Aerovia/blob/main/docs/PROJECT.md" },
    { label: "Release checks", url: "https://github.com/i-amitsingh/Aerovia/actions/runs/50677471812" },
    { label: "Deployment guide", url: "https://github.com/i-amitsingh/Aerovia/blob/main/deploy/README.md" },
  ],
  sections: [
    {
      title: "One route, two different purchases",
      text: "A traveller flying from Bengaluru to Delhi can buy a seat on a scheduled flight. A team flying the same route might need an entire aircraft. Both start with the same questions about dates and passengers. The difference is who can promise that the trip will happen.",
      items: [
        "For a seat, the airline must accept the booking and issue a ticket.",
        "For a charter, an operator must offer an available aircraft at an agreed price. The traveller then pays in stages.",
        "The working demo covers both journeys. It uses simulated payments and test inventory. No real tickets are issued.",
      ],
    },
    {
      title: "Planning before signing in",
      text: "A traveller can explore a route before creating an account. The planner starts with 17 airports, supports one-way and return dates, and lets people swap airports without retyping either city. For airline searches, children’s ages at departure help determine which fares are eligible.",
      items: [
        "Save up to 20 draft plans in the browser. Signing out leaves these drafts on the device, so someone using a shared computer needs to remove them separately.",
        "Sign in to confirm a booking. My trips retrieves reservations from the account, so the traveller can return on another device.",
        "If no offers match, change the filters or dates. A supplier outage never silently replaces real inventory with demo flights.",
      ],
      figure: { file: "calendar", alt: "December calendar open above the Bengaluru to New Delhi departure field", caption: "The date picker keeps the route, party size and trip type in view." },
    },
    {
      title: "Keeping the return fare intact",
      text: "The demo search lets travellers mix outbound and return flights. An airline can instead price the two legs together. Letting someone swap just the return flight could leave them with a fare the airline never offered.",
      items: [
        "Show both legs under one Select button when the supplier bundles them.",
        "Display local airport times and the total in rupees for the whole group. Let travellers filter by stops, airline, departure time and price.",
      ],
      figure: { file: "results", alt: "Sample Air flights XX101 and XX102 grouped under a single Select button", caption: "One selection covers the entire Bengaluru–Delhi round trip in this test search." },
    },
    {
      title: "Reviewing the trip while entering names",
      text: "After selection, the itinerary stays beside the passenger form on desktop. A traveller can check both dates and the total before entering the name on their ID. Change flight takes them back to the options if either leg looks wrong.",
      figure: { file: "passenger", alt: "Passenger details form next to both flights and a ₹15,000 total", caption: "The sample fare is ₹15,000 for both legs. The itinerary remains visible through passenger entry." },
    },
    {
      title: "What happens after payment?",
      text: "A traveller closes checkout just after their bank debits the fare. Asking them to pay again risks a duplicate charge. AeroVia keeps a pending reference in My trips so they can check the existing payment first.",
      items: [
        "Payment received. The server verifies the captured amount with Razorpay and checks the fare again. If that check fails, it starts a full refund.",
        "Airline confirmed. The reservation appears with the airline’s booking reference (PNR). A ticket download becomes available only when the supplier provides electronic ticket numbers.",
        "Outcome unclear. If the airline response times out, the booking goes to review. The system looks for an existing order before anyone retries.",
      ],
    },
    {
      title: "My trips, documents and refunds",
      text: "A booking reference ties the itinerary, payment status and available documents together. In the simulator, a traveller can try a declined payment, retry successfully and download a sample ticket, invoice and confirmation email. These documents cannot be used for travel.",
      items: [
        "Before departure, the simulator checks refund eligibility separately for each leg. A return trip can have different fare rules in each direction.",
        "A pending refund stays open until the gateway confirms it. If it fails, the team can investigate the original transaction without creating a second refund.",
        "Changes and cancellations for confirmed supplier bookings still require assistance from the supplier.",
      ],
    },
    {
      title: "Booking a private aircraft",
      text: "The charter tab keeps the route and date controls familiar. The next action changes to Browse aircraft because the traveller needs an operator’s quote before they can pay.",
      items: [
        "Compare the aircraft, operator, total and terms. An operator can revise an open quote, so the traveller gets to review the latest terms before accepting.",
        "Check availability against maintenance windows and existing reservations. Once the traveller accepts a quote, competing offers close.",
        "Collect a 25% advance, then unlock the balance. For a ₹4,00,000 charter, My trips tracks ₹1,00,000 upfront and ₹3,00,000 remaining against one trip.",
      ],
      figure: { file: "charter", alt: "Mobile private charter planner showing route, date and Browse aircraft", caption: "The mobile charter flow starts with an aircraft request." },
    },
    {
      title: "Managing a fleet without double bookings",
      text: "An approved operator can list aircraft, block maintenance periods and quote incoming requests. Search excludes aircraft with too few seats, overlapping commitments or a suspended operator. An operator cannot bid on their own trip with their own aircraft.",
      items: [
        "Each aircraft has one current quote per request. A quote expires after 24 hours or at departure, whichever comes first.",
        "Two travellers can see the same aircraft before either pays. At reservation time the API locks the request and aircraft, then checks the latest price and availability again. Only one conflicting reservation can succeed.",
        "A background worker can release an unpaid local hold after 15 minutes. It keeps the hold if an open payment order could still settle.",
      ],
    },
    {
      title: "What an administrator sees",
      text: "The admin workspace brings operator applications, user accounts, booking lookup and payment exceptions together. A support account cannot perform admin actions. Each administrative decision records who acted, what changed, why and when.",
      items: [
        "Suspending an operator revokes active sessions and removes the fleet from new searches. Administrators cannot use the user list to change their own privileges.",
        "The collections view separates test and live payments. It counts a charter deposit and balance as two payments for one trip.",
        "Gross collections include captured payments. Net collections deduct completed refunds from the original payment day in Indian Standard Time. Supplier costs, taxes and gateway fees still need separate accounting.",
      ],
    },
    {
      title: "Behind the booking screen",
      text: "The Next.js interface sends the selected offer ID to a NestJS API. The server looks up the original search in Redis, where mock offers expire after 15 minutes. This keeps the fare calculation on the server and gives stale searches a clear cutoff.",
      items: [
        "PostgreSQL and Prisma store accounts, reservations and payments. A unique account and search pair prevents a repeated submission from creating a second booking.",
        "Duffel handles airline offers and orders. A single database update lets only one payment callback start ticket processing, even when multiple notifications arrive.",
        "Operators manage fleet availability. Administrators review exceptions and track refunds separately from collected payments so an outstanding refund stays visible.",
      ],
    },
    {
      title: "Engineering deep dive",
      engineering: true,
    },
    {
      title: "From browser to booking record",
      text: "The TypeScript project keeps the web app and API in one pnpm workspace. React Query refreshes server data, Zustand controls open panels, and React Hook Form with Zod validates inputs. Tailwind, Radix and DayPicker provide the interface controls.",
      items: [
        "Search. POST /api/v1/flights/search returns a search ID and offers. Before checkout, the API compares the selected itinerary, passenger ages and price with the supplier’s current offer.",
        "Reserve. POST /api/v1/bookings creates the pending record. My trips uses GET on the same route to retrieve the signed-in traveller’s reservations.",
        "Settle. A signed payment notification triggers a fresh gateway lookup. A background check covers missed notifications. The API checks the order, currency and captured amount before issuing.",
        "Charter. One request can have multiple quotes. The selected quote connects the aircraft to separate advance and balance records.",
      ],
    },
    {
      title: "Protecting accounts and passenger data",
      text: "Passwords use Argon2id. The browser receives HTTP-only session cookies, while the server keeps supplier and payment credentials. Access lasts 15 minutes, and a rotating refresh credential keeps a signed-in session available for up to seven days.",
      items: [
        "The API checks the current role in the database, validates browser writes against cross-site requests and shares rate limits through Redis.",
        "Request IDs let operators trace errors without recording passenger form bodies in API logs.",
        "The airline flow filters out offers requiring passport details the form cannot yet collect. The demo uses fictional passengers.",
      ],
    },
    {
      title: "What the tests established",
      text: "The December 2026 project guide records 25 backend unit tests, nine frontend unit tests, seven integration tests with PostgreSQL and Redis, and eight Chrome scenarios. One integration test delivered concurrent payment notifications and checked that the simulated supplier received a single order.",
      benchmark: [
        ["Mock flight search", 7, 91, 104],
        ["Anonymous session", 3, 5, 7],
        ["Service readiness", 5, 7, 9],
      ],
    },
    {
      title: "Deployment and monitoring",
      text: "The release workflow exercised a Docker stack with two API replicas on a temporary GitHub runner. Caddy handled HTTPS and routed page requests to Next.js and API calls to NestJS. Both replicas used the same PostgreSQL and Redis services.",
      items: [
        "A separate migration step updates the database before the application starts. The running API has restricted database permissions.",
        "The readiness check tests database and cache connectivity. Prometheus collects private service metrics from both replicas.",
        "The release check verified HTTPS and private routes on the temporary runner. The public demo runs separately on Netlify and Render. Real bookings still require provider acceptance and production verification.",
      ],
    },
    {
      title: "Testing and launch readiness",
      text: "The project’s browser tests cover session persistence after a reload, bundled return fares, charter deposits and balance payments, fleet controls and admin review queues. The screenshots above use the local app and sample flight data.",
      items: [
        "Complete keyboard, screen reader and contrast checks across the search, checkout and recovery flows. The browser scenarios cover representative screen sizes only.",
        "Before launch, verify the hosted checkout, complete supplier and payment provider acceptance checks, and rehearse recovery for unresolved bookings.",
        "After launch, measure how often paid bookings reach airline confirmation, how long ticket issuance takes and how many refunds remain unresolved. For charters, track time to first quote and the share of accepted quotes that reach deposit.",
      ],
    },
  ],
};
