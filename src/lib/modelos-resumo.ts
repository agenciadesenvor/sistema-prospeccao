import "server-only";

import { db } from "@/lib/db";
import { marcacoes } from "@/lib/modelos";

export type ResumoModelo = { id: string; nome: string; ativo: boolean; variaveis: string[]; previas: number };

/** O mesmo padrão de {{variável}} de lib/modelos (RE_MARCA), em sintaxe do Postgres. */
const PADRAO_PG = "\\{\\{\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\}\\}";

/**
 * Lista os modelos com as variáveis que cada um usa, sem trazer o HTML.
 *
 * Antes, a tela de cada cliente e a de Prévias liam o HTML inteiro de todos
 * os modelos (uns 45 KB cada, mais de 1 MB com 24 modelos) só para achar as
 * {{variáveis}}. No Postgres o próprio banco extrai as variáveis e devolve só
 * a lista. No SQLite local, que não tem regexp_matches, segue o jeito antigo.
 */
export async function resumoDosModelos(soAtivos = false): Promise<ResumoModelo[]> {
  const url = process.env.DATABASE_URL?.trim() || "file:";
  if (!url.startsWith("file:")) {
    const linhas = await db.$queryRaw<{ id: string; nome: string; ativo: boolean; variaveis: string[] | null; previas: number }[]>`
      SELECT m."id", m."nome", m."ativo",
        (SELECT array_agg(DISTINCT x[1]) FROM regexp_matches(m."html", ${PADRAO_PG}, 'g') AS x) AS "variaveis",
        (SELECT count(*)::int FROM "Previa" p WHERE p."modeloId" = m."id") AS "previas"
      FROM "Modelo" m
      WHERE (${soAtivos} = false OR m."ativo" = true)
      ORDER BY m."atualizadoEm" DESC`;
    return linhas.map((l) => ({ ...l, variaveis: l.variaveis ?? [] }));
  }
  const ms = await db.modelo.findMany({
    where: soAtivos ? { ativo: true } : undefined,
    orderBy: { atualizadoEm: "desc" },
    select: { id: true, nome: true, ativo: true, html: true, _count: { select: { previas: true } } },
  });
  return ms.map((m) => ({ id: m.id, nome: m.nome, ativo: m.ativo, variaveis: marcacoes(m.html), previas: m._count.previas }));
}
