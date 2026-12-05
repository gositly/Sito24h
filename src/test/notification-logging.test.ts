import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { transpileModule, ModuleKind } from "typescript";
import { describe, expect, it, vi } from "vitest";

const source = readFileSync(resolve(process.cwd(), "supabase/functions/send-lead-notification/index.ts"), "utf8");

function createHandler(send = vi.fn().mockResolvedValue({ data: { id: "test" }, error: null })) {
  let handler: ((request: Request) => Promise<Response>) | undefined;
  const logs = { log: vi.fn(), error: vi.fn() };
  const runtime = {
    env: { get: () => "test-only" },
    serve: (callback: typeof handler) => { handler = callback; },
  };
  const script = transpileModule(source.replace(/^import .*Resend.*;\n/, ""), {
    compilerOptions: { module: ModuleKind.None },
  }).outputText;
  class MockResend { emails = { send }; }
  new Function("Resend", "Deno", "console", script)(MockResend, runtime, logs);
  if (!handler) throw new Error("Handler was not registered");
  return { handler, logs, send };
}

const request = (body: object) => new Request("https://example.test/notification", {
  method: "POST",
  headers: { apikey: "test-only", "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

describe("notification log privacy", () => {
  it("does not log the submitted email when the rate limit is exceeded", async () => {
    const { handler, logs, send } = createHandler();
    const email = "private-rate-limit@example.test";
    for (let i = 0; i < 5; i++) await handler(request({ email }));
    const response = await handler(request({ email }));
    expect(response.status).toBe(429);
    expect(logs.error).toHaveBeenCalledWith("Rate limit exceeded");
    expect(JSON.stringify(logs.error.mock.calls)).not.toContain(email);
    expect(send).not.toHaveBeenCalled();
  });

  it("does not log personal data from provider responses", async () => {
    const email = "private-provider@example.test";
    const { handler, logs } = createHandler(vi.fn().mockResolvedValue({ email }));
    expect((await handler(request({ nome: "Test", cognome: "Person", email }))).status).toBe(200);
    expect(logs.log).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(logs.log.mock.calls)).not.toContain(email);
  });

  it("does not log personal data from provider exceptions", async () => {
    const email = "private-error@example.test";
    const { handler, logs } = createHandler(vi.fn().mockRejectedValue(new Error(email)));
    expect((await handler(request({ nome: "Test", cognome: "Person", email }))).status).toBe(500);
    expect(logs.error).toHaveBeenCalledWith("Email notification failed");
    expect(JSON.stringify(logs.error.mock.calls)).not.toContain(email);
  });
});