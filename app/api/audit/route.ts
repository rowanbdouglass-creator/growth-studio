/**
 * Retired endpoint.
 *
 *   POST /api/audit  → 410 Gone
 *
 * The old ad audit asked the model for a "plausible" transcript with
 * invented £ figures. It is withdrawn until the real ad audit exists:
 * findings drawn only from collected data (tracking on the site, the
 * Meta Ad Library, read-only account access). The website audit lives
 * at /api/audit/website and is unaffected.
 */

export const dynamic = "force-dynamic";

export async function POST() {
  return Response.json(
    {
      error:
        "The ad audit is being rebuilt on real data. Join the waitlist at /tools/ad-audit.",
    },
    { status: 410 }
  );
}
