import { dictionaryResponse, dictionaryParams } from '@conce/storefront/runtime/dictionary-route';

export const dynamic = 'force-static';

export const dynamicParams = false;

export const generateStaticParams = dictionaryParams;

export const GET = dictionaryResponse;
