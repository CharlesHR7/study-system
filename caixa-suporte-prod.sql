-- Hangar 101 — Caixa de suporte unificada (dono, 22/dez/2026:
-- "Construir assim"). Apply in the PROD Neon SQL Editor, same flow as
-- the previous prod SQL files. Idempotent: safe to run twice.
--
-- O que cria:
--  1. Três colunas em "Feedback" — "category" (categoria do caso:
--     suporte | pagamento | conteudo | sugestao | reclamacao | outro),
--     "email" (e-mail do remetente, para responder a quem enviou sem
--     conta) e "lang" (idioma do envio, para as respostas saírem na
--     língua do cliente).
--  2. A tabela "FeedbackMessage" — o fio de conversa de cada caso
--     (a mensagem original continua em Feedback.message; as respostas
--     do dono e do cliente vivem aqui).
--
-- Sem este SQL, o código novo degrada com elegância (padrão da casa):
-- os casos continuam a entrar e a ser lidos, as confirmações e os
-- alertas por e-mail funcionam, e as respostas do dono entregam-se
-- na caixa do cliente e por e-mail — só a categoria fica "outro" e o
-- fio não persiste até o SQL correr. Nada parte.

ALTER TABLE "Feedback" ADD COLUMN IF NOT EXISTS "category" TEXT;
ALTER TABLE "Feedback" ADD COLUMN IF NOT EXISTS "email" TEXT;
ALTER TABLE "Feedback" ADD COLUMN IF NOT EXISTS "lang" TEXT;

CREATE TABLE IF NOT EXISTS "FeedbackMessage" (
  "id"         TEXT PRIMARY KEY,
  "feedbackId" TEXT NOT NULL REFERENCES "Feedback"("id") ON DELETE CASCADE,
  "author"     TEXT NOT NULL,
  "body"       TEXT NOT NULL,
  "createdAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS "FeedbackMessage_feedbackId_createdAt_idx"
  ON "FeedbackMessage" ("feedbackId", "createdAt");
