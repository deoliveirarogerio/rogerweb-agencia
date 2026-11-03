import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { handleLead } from '../../../lib/lead-handler';

// Roda no Worker (não vira arquivo estático no build)
export const prerender = false;

export const POST: APIRoute = ({ request }) => handleLead(request, env, 'orcamento');
