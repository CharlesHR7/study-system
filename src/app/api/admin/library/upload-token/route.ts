import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/serverAuth';
import { isBlobConfigured } from '@/lib/blob';

export const runtime = 'nodejs';

// Upload dos PDFs da Biblioteca — padrão CLIENT UPLOAD do Vercel Blob:
// o navegador sobe o arquivo DIRETO pro Blob (PDFs de 100+ MB não
// cabem no corpo de uma function), e esta rota só emite o token pra
// quem é admin do site. Sem BLOB_READ_WRITE_TOKEN (store ainda não
// criado na Vercel), responde 503 com o motivo — nunca quebra.
// F9 (Missão 4): forma booleana do helper partilhado getAdminUser
// (serverAuth) — antes era outra cópia inline da resolução de sessão.
async function isAdminRequest(): Promise<boolean> {
  return (await getAdminUser()) !== null;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!isBlobConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'File storage is not configured: create the Blob store for this project in Vercel (Storage → Create → Blob) so BLOB_READ_WRITE_TOKEN is set, then try again.',
      },
      { status: 503 },
    );
  }

  const body = (await req.json().catch(() => null)) as HandleUploadBody | null;
  if (!body) return NextResponse.json({ ok: false, error: 'Invalid upload request.' }, { status: 400 });

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        if (!(await isAdminRequest())) {
          throw new Error('Forbidden — site admin only.');
        }
        if (!pathname.toLowerCase().endsWith('.pdf')) {
          throw new Error('Only PDF files are accepted in the Reference Library.');
        }
        return {
          allowedContentTypes: ['application/pdf'],
          maximumSizeInBytes: 600 * 1024 * 1024, // teto generoso pros handbooks grandes
          addRandomSuffix: false,
        };
      },
      onUploadCompleted: async () => {
        // Os metadados são salvos pelo formulário do admin (rota
        // /api/admin/library) depois que o upload resolve no cliente —
        // aqui não há nada pra gravar.
      },
    });
    return NextResponse.json(jsonResponse);
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : 'Upload failed.' },
      { status: 400 },
    );
  }
}
