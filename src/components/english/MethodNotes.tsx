// Notas do método + regra de conclusão + nota da captura de voz.
// Um só texto, usado no topo do curso (/app/english) e na página pública
// de amostras — é o que o Charles pediu deixar claro (19/dez/2026):
// revisão + releitura + shadowing são obrigatórios, sem isso não dá
// resultado; lição concluída = todos os chunks ≥80% no drill; a captura
// pode escrever números/siglas de outro jeito (2 em vez de two, f o d
// em vez de FOD) e isso já conta como certo.
export default function MethodNotes() {
  return (
    <section className="rounded-[24px] border-2 border-[#f59e0b] bg-[#fef3c7] px-5 py-6 md:px-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b45309]">Antes de começar · leia isto</p>
      <h2 className="mt-2 font-display text-xl font-extrabold text-[#0b1e3a] md:text-2xl">O método exige a sua parte — e é assim que a lição conta como concluída</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        <div className="rounded-[20px] bg-white px-5 py-4">
          <h3 className="font-bold text-[#0b1e3a]">1 · Revisão, releitura e shadowing</h3>
          <p className="mt-1.5 text-slate-700">
            O método requer <b>revisão</b> (os chunks voltam na revisão espaçada), <b>releitura dos
            textos</b> e <b>prática em modo shadowing</b> — repetir em voz alta junto com o áudio,
            copiando o ritmo. Só ouvir uma vez e passar à lição seguinte <b>não dá resultado</b>:
            a frase tem de sair da sua boca muitas vezes até sair sozinha.
          </p>
        </div>
        <div className="rounded-[20px] bg-white px-5 py-4">
          <h3 className="font-bold text-[#0b1e3a]">2 · Quando a lição fica concluída ✓</h3>
          <p className="mt-1.5 text-slate-700">
            A lição é registrada como <b>concluída</b> quando <b>todos os chunks</b> forem ditos com{' '}
            <b>80% ou mais</b> no drill ouve-e-repete (vale a sua melhor tentativa de cada chunk).
            Faltou algum? O progresso fica salvo na mesma — repita só os que faltaram, quando
            quiser, para fechar a lição.
          </p>
        </div>
        <div className="rounded-[20px] bg-white px-5 py-4">
          <h3 className="font-bold text-[#0b1e3a]">3 · Se a captura ouvir “diferente”</h3>
          <p className="mt-1.5 text-slate-700">
            Pode acontecer: a captura de voz às vezes escreve <b>“2” em vez de “two”</b>, ou{' '}
            <b>“f o d” em vez de “FOD”</b>. Isso <b>já conta como certo</b> — números e siglas
            soletradas são reconhecidos. Se mesmo assim uma palavra ficar marcada, ouça o replay,
            repita com calma e tente outra vez: nem sempre é a sua fala, às vezes é só a captura.
          </p>
        </div>
      </div>
    </section>
  );
}
