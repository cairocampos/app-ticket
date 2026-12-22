import { connection } from "next/server";
import { listTickets } from "@/lib/tickets";

export async function GET() {
  // Com Cache Components ativo, um GET sem dados de requisição seria
  // pré-renderizado no build. connection() garante que a resposta reflita
  // o estado atual da memória a cada requisição.
  await connection();

  const tickets = listTickets();
  return Response.json({ data: tickets, total: tickets.length });
}
