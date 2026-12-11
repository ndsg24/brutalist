import { isLanguage, languages, loadDictionary } from '@/shared/i18n/resources';

export const dynamic = 'force-static';

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((language) => ({ language }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ language: string }> },
) {
  const { language } = await params;

  if (!isLanguage(language)) {
    return new Response(null, { status: 404 });
  }

  return Response.json(await loadDictionary(language), {
    headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' },
  });
}
