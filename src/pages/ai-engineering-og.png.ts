import { pngDataUri, renderOgResponse, workshopsOgNode } from '@/utils/og';
import type { APIRoute } from 'astro';
import portraitImage from '@/assets/profile.jpg?buffer';

export const GET: APIRoute = async () =>
	renderOgResponse(workshopsOgNode(await pngDataUri(portraitImage)));
