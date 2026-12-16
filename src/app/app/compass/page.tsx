import CompassHouseClient from './CompassHouseClient';

// Página da Bússola da CASA (Charles, 30/nov/2026): desde a limpeza
// de 16/dez/2026 mostra só as Fichas de Estudo (com a explicação
// curta do que elas são) — coexiste com a rota dinâmica [world] sem
// tocar nela.
export default function CompassHousePage() {
  return <CompassHouseClient />;
}
