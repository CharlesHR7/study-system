// Study Sheets — decisão PURA de abertura de uma folha (sem sessão,
// sem BD): recebe o detalhe de acesso já resolvido e os factos da
// folha (casas a que pertence e licenças ligadas pelos módulos) e
// devolve aberto/fechado. studySheetsAccess.ts resolve o detalhe a
// partir das linhas do utilizador e delega aqui — uma só régua para
// o leitor novo, para a vista legada (?legacy=1) e para as listagens.
//
// Régua (dono, 21/dez/2026 + correção 22/dez/2026):
// - Folha LIGADA a módulos (MODULE_SHEETS): abre se alguma licença
//   ligada estiver premium para o aluno — granular pós-corte
//   (granularLicences), ou casa dessa licença aberta por inteiro
//   (houseOpen: pack avulso da casa ou passe pré-corte da família).
//   Furo corrigido 22/dez/2026: a ordem antiga testava primeiro
//   `sheetLicences` — e nas folhas de agência ALL isso devolve as 4
//   casas — contra houseOpen, por isso UMA casa aberta (ex.: AME
//   derivada de um passe de Balloons pré-corte) abria TODAS as
//   folhas ALL, mesmo as ligadas só a licenças que o aluno não tem
//   (prova ao vivo: Compra Teste, só Balloons+HF1, lia P05 e C01
//   inteiras via ?legacy=1). A ligação a módulos manda primeiro.
// - Folha SEM ligação a módulos (extensões/regulação da casa): abre
//   com qualquer passe da(s) casa(s) da folha — houseOpen ou
//   granularHouses — como sempre foi a régua publicada.

export type SheetGateDetail = {
  /** Casas abertas por inteiro (pack avulso ou passe pré-corte). */
  houseOpen: ReadonlySet<string>;
  /** Licenças de banco premium pós-corte (derivação granular). */
  granularLicences: ReadonlySet<string>;
  /** Casas com pelo menos uma licença granular (folhas sem ligação). */
  granularHouses: ReadonlySet<string>;
};

export function sheetOpensFor(
  detail: SheetGateDetail,
  sheetHouses: readonly string[],
  linkedLicences: readonly string[] | undefined,
  houseOfLicence: (licenceId: string) => string | undefined,
): boolean {
  if (linkedLicences && linkedLicences.length > 0) {
    for (const id of linkedLicences) {
      if (detail.granularLicences.has(id)) return true;
      const house = houseOfLicence(id);
      if (house && detail.houseOpen.has(house)) return true;
    }
    return false;
  }
  if (sheetHouses.some((h) => detail.houseOpen.has(h))) return true;
  return sheetHouses.some((h) => detail.granularHouses.has(h));
}
