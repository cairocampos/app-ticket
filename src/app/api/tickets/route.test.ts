import { beforeEach, describe, expect, it, vi } from "vitest";
import { connection } from "next/server";
import { GET } from "./route";
import { listTickets, type Ticket } from "@/lib/tickets";

// connection() exige o contexto de requisição do Next.js, que não existe
// no Vitest. Substituímos só ela e mantemos o restante de next/server.
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: vi.fn(async () => {}),
}));

describe("GET /api/tickets", () => {
  beforeEach(() => {
    vi.mocked(connection).mockClear();
  });

  it("responde 200 com JSON", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
  });

  it("retorna todos os tickets em memória e o total", async () => {
    const response = await GET();
    const body = (await response.json()) as { data: Ticket[]; total: number };

    expect(body.data).toEqual(listTickets());
    expect(body.total).toBe(body.data.length);
    expect(body.total).toBeGreaterThan(0);
  });

  it("aguarda connection() para responder dinamicamente", async () => {
    await GET();

    expect(connection).toHaveBeenCalledTimes(1);
  });

  it("retorna tickets com o formato esperado", async () => {
    const response = await GET();
    const { data } = (await response.json()) as { data: Ticket[] };

    for (const ticket of data) {
      expect(ticket).toMatchObject({
        id: expect.stringMatching(/^TCK-\d+$/),
        title: expect.any(String),
        status: expect.stringMatching(/^(open|in_progress|resolved|closed)$/),
        priority: expect.stringMatching(/^(low|medium|high|urgent)$/),
        tags: expect.any(Array),
      });
      expect(Number.isNaN(Date.parse(ticket.createdAt))).toBe(false);
    }
  });
});
