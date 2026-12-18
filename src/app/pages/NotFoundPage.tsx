// Shown when the address does not point to any deck.
export function NotFoundPage({ homeHref = './' }: { homeHref?: string }) {
  return (
    <main className="error-page error-page-plain">
      <h1>Página não encontrada</h1>
      <p>Este endereço não leva a nenhum tópico.</p>
      <a href={homeHref}>Voltar ao início</a>
    </main>
  );
}
