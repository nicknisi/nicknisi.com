import { fieldOgNode, renderOgResponse } from '@/utils/og';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () =>
	renderOgResponse(fieldOgNode({
		title: 'Your agent says it’s done. Is it?',
		label: 'Hands-on workshops',
		detail: 'Nick Nisi',
	}));
