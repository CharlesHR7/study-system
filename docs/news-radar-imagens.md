# Aviation News — imagem obrigatória (Charles, 19/dez/2026)

Toda história publicada leva imagem que traduza a notícia:
1. Preferir foto oficial/PD/CC do tipo/sistema (verificar licença na API
   do Commons; crédito na legenda). Guardar em public/editorial/news-*.jpg
   e preencher imageUrl+imageCaption no admin (campos já existem).
2. Sem foto defensável: reutilizar foto do tipo já no editorial ou
   ilustração genérica claramente identificada.
3. Rede de segurança no código: newsImage() em src/lib/news-public.ts
   mapeia tipos conhecidos no título — adicionar padrão novo quando
   surgir tipo novo sem foto própria.
