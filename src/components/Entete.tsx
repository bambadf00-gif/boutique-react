export type EnteteProps = {
  nombreArticles: number;
};

export function Entete({ nombreArticles }: EnteteProps) {
  return (
    <header>
      <h1>Mini-boutique</h1>
      <p>Panier: {nombreArticles} article(s)</p>
    </header>
  );
}
