// Scrokroad balance for CodexBar (https://github.com/steipete/CodexBar), as a local plugin.
// Install: copy this file to ~/.config/codexbar/providers/ (or Settings → Plugins → Install…), then add your key.
// One GET to https://api.scrokroad.com/v1/credits per refresh: read-only, runs no inference, costs nothing.
defineProvider({
  id: "scrokroad",
  name: "Scrokroad",
  icon: { monogram: "SR", tint: "#C8FF45" },
  endpoints: ["https://api.scrokroad.com"],
  auth: { type: "bearer", secret: "SCROKROAD_API_KEY" },
  dashboardURL: "https://scrokroad.com/dashboard",
  settings: [
    { key: "SCROKROAD_API_KEY", title: "API key", subtitle: "Create one in the Scrokroad console.", type: "secure" },
  ],
  capabilities: ["http-status"],
  async fetchUsage(ctx) {
    const response = await ctx.http.get("https://api.scrokroad.com/v1/credits");
    if (response.status === 401) throw ctx.fail.authenticationExpired("Check your Scrokroad API key in Settings.");
    if (response.status === 403) throw ctx.fail.permissionDenied("This Scrokroad API key cannot read credits.");
    if (response.status === 429) throw ctx.fail.rateLimited("Scrokroad is rate limiting requests. Try again later.");
    if (response.status >= 500) throw ctx.fail.providerUnavailable("Scrokroad request failed. Try refreshing later.");
    if (response.status !== 200) throw ctx.fail.apiFailure("Scrokroad request failed. Try refreshing later.");
    const fail = (): never => {
      throw ctx.fail.parseFailure("Scrokroad returned an unrecognized response.");
    };
    let body: Record<string, unknown>;
    try {
      const decoded: unknown = JSON.parse(response.bodyText);
      if (!decoded || typeof decoded !== "object" || Array.isArray(decoded)) return fail();
      body = decoded as Record<string, unknown>;
    } catch (error) {
      void error;
      return fail();
    }
    // Money is integer micro-dollars (1 USD = 1,000,000). Format with exact integer steps only: round half up to the
    // cent, take the remainder with %, and divide only exact multiples, so no value is ever approximated.
    const micros = (value: unknown): number =>
      typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= 9_000_000_000_000_000
        ? value
        : fail();
    const usd = (value: number): string => {
      const shifted = value + 5000;
      const cents = (shifted - (shifted % 10000)) / 10000;
      const centsPart = cents % 100;
      const dollars = (cents - centsPart) / 100;
      return `$${dollars.toLocaleString("en-US")}.${String(centsPart).padStart(2, "0")}`;
    };
    const available = micros(body.available_micros);
    const reserved = micros(body.reserved_micros);
    const debt = micros(body.debt_micros);
    return {
      details: [
        {
          title: "Credits",
          rows: [
            { label: "Available", value: usd(available) },
            ...(reserved > 0 ? [{ label: "Held for running requests", value: usd(reserved) }] : []),
            ...(debt > 0 ? [{ label: "Debt", value: usd(debt) }] : []),
          ],
        },
      ],
      dataConfidence: "exact",
    };
  },
});
