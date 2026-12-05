import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { transpileModule, ModuleKind } from "typescript";
import { describe, expect, it, vi } from "vitest";

const source = readFileSync(resolve(process.cwd(), "supabase/functions/send-lead-notification/index.ts"), "utf8");

describe("send-lead-notification disattivata", () => {
  it("non importa più il servizio email", () => {
    expect(source).not.toMatch(/resend/i);
    expect(source).not.toMatch(/RESEND_API_KEY/);
  });

  it("risponde sempre 410 senza inviare nulla", async () => {
    let handler: ((request: Request) => Response) | undefined;
    const runtime = { serve: (cb: typeof handler) => { handler = cb; } };
    const script = transpileModule(source, { compilerOptions: { module: ModuleKind.None } }).outputText;
    const logs = { log: vi.fn(), error: vi.fn() };
    new Function("Deno", "console", script)(runtime, logs);
    if (!handler) throw new Error("Handler was not registered");
    const res = handler(new Request("https://example.test/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome: "A", cognome: "B", email: "x@example.test" }),
    }));
    expect(res.status).toBe(410);
    expect(logs.log).not.toHaveBeenCalled();
  });
});
