import type { APIRoute } from 'astro';

// RFC 9116 recommends an Expires date less than a year away. The site is
// rebuilt often (Renovate), so the date is set at build time and stays fresh.
const VALIDITY_DAYS = 180;

export const GET: APIRoute = ({ site }) => {
	const expires = new Date(Date.now() + VALIDITY_DAYS * 24 * 60 * 60 * 1000);
	expires.setUTCHours(0, 0, 0, 0);

	const body = [
		'Contact: mailto:spam+securitytxt@xxczaki.com',
		`Expires: ${expires.toISOString().replace('.000Z', 'Z')}`,
		'Encryption: https://github.com/xxczaki.gpg',
		'Preferred-Languages: en, de, pl',
		`Canonical: ${new URL('/.well-known/security.txt', site).href}`,
		'',
	].join('\n');

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
