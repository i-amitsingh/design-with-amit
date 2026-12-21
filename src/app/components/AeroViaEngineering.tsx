const source = "https://github.com/i-amitsingh/Aerovia/blob/d913f91fc14d5f36f4f1c6935a1eab6e3c7aa59a/apps/";

const examples = [
  {
    title: "Frontend state after a charter update",
    path: "web/src/components/charter.tsx#L63-L69",
    text: "After a successful change, React Query marks related charter queries stale and refetches active views. A new quote or reservation can affect several screens, so the client asks the API for current data instead of editing each cached list separately.",
    code: `function useAction() {
  const cache = useQueryClient();
  return useMutation({
    mutationFn: ({ path, data = {} }: { path: string; data?: object }) => api(path, data),
    onSuccess: () => cache.invalidateQueries({ queryKey: ['charter'] }),
  });
}`,
  },
  {
    title: "API example · selecting a fare",
    path: "api/src/modules/flights/flights.module.ts#L185-L251",
    text: "This example selects the first offer from a one-way mock search. The signed-in session identifies the customer. The server retrieves the price from Redis using the search ID. The request contains no client-supplied total.",
    code: `POST /api/v1/bookings
Content-Type: application/json

{
  "searchId": "dd26278b-2499-4d05-89a4-03e215b34ac5",
  "choices": [0],
  "passengers": [
    { "name": "Sample Traveller", "dob": "1995-01-01" }
  ]
}`,
    note: "The API checks for an existing booking first. A retry returns that record even after the search expires. A new booking against an expired search receives HTTP 409 and a prompt to search again.",
  },
  {
    title: "PostgreSQL relationships and indexes",
    path: "api/prisma/schema.prisma#L45-L165",
    text: "A customer can have many bookings, but only one per search. A charter request can receive quotes from multiple aircraft, with one current quote per aircraft. Each quote can link to separate booking records for its deposit and balance.",
    code: `// Booking
@@unique([userId, searchId])
@@index([userId, createdAt])
@@index([status, reference])

// Quote
@@unique([requestId, planeId])

// Grounding
@@index([planeId, start])`,
    note: "Unique constraints reject duplicate pairs at write time. The other indexes support trip history, status lookups and maintenance searches. The maintenance index alone cannot prevent an overlapping reservation.",
  },
  {
    title: "Two payment notifications, one airline order",
    path: "api/src/modules/flights/payments.ts#L327-L381",
    text: "The checkout callback and a gateway notification can arrive together. Both can report the same captured payment. A conditional update makes the database decide which handler gets to contact the airline.",
    code: `const claimed = await this.db.booking.updateMany({
  where: { reference: b.reference, status: 'PENDING', paymentId: null },
  data: { status: 'ISSUING', paidAt: new Date(), paymentId },
});
const where = { reference: b.reference };
if (!claimed.count) return this.db.booking.findUniqueOrThrow({ where });`,
    note: "Once one handler moves the row to ISSUING, the second update matches zero rows. If the airline later times out, recovery looks for the original order before a retry. The database transaction cannot guarantee what happened at an external supplier.",
  },
  {
    title: "Row locking for charter balances",
    path: "api/src/modules/charter/charter.module.ts#L243-L264",
    text: "Two open tabs can request the remaining balance at the same time. Inside a Prisma transaction, the API locks the quote before reading the deposit and balance. The second request waits until the first transaction finishes.",
    code: `SELECT id FROM "Quote" WHERE id = $1 FOR UPDATE;`,
    note: "The simplified SQL shows the parameterized lock. The handler checks ownership, a paid advance and a future departure. If a balance already exists, it returns the quote ID. Otherwise it creates the balance for the agreed price minus the deposit.",
  },
];

export function AeroViaEngineering() {
  return (
    <div className="engineering">
      <ol aria-label="Request path">
        <li><strong>Next.js</strong>Browser interface</li>
        <li><strong>NestJS</strong>Validation and booking rules</li>
        <li><strong>Redis + PostgreSQL</strong>Offers and durable records</li>
      </ol>
      <p>The API also calls Duffel for airline orders and Razorpay for payments. Select a topic to inspect the implementation.</p>
      {examples.map(({ title, text, code, note, path }) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{text}</p>
          <pre><code>{code}</code></pre>
          {note && <p>{note}</p>}
          <a className="text-link" href={source + path}>View {path.split("/").pop()?.split("#")[0]} on GitHub ↗</a>
        </details>
      ))}
    </div>
  );
}
