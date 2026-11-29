/**
 * Aparece na hora em que se clica num link do painel, enquanto o servidor
 * monta a página. Sem isto a tela ficava parada até a página chegar, e o
 * clique parecia não ter pegado.
 */
export default function Carregando() {
  return (
    <div aria-busy="true" aria-label="Carregando" className="flex flex-col gap-4">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-rebaixo" />
      <div className="caixa h-32 animate-pulse bg-rebaixo/60" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="caixa h-40 animate-pulse bg-rebaixo/60" />
        <div className="caixa h-40 animate-pulse bg-rebaixo/60" />
      </div>
    </div>
  );
}
