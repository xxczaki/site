import { PERSON, PROFILES } from './person';

/** Structured data for search engines. */
export const getSchema = (site: URL) => ({
	'@context': 'https://schema.org',
	'@type': 'ProfilePage',
	mainEntity: {
		'@type': 'Person',
		url: site.origin,
		image: new URL('/me.jpg', site).href,
		name: PERSON.name,
		alternateName: PERSON.username,
		description: PERSON.jobTitle,
		jobTitle: PERSON.jobTitle,
		worksFor: { '@type': 'Organization', ...PERSON.employer },
		sameAs: Object.values(PROFILES),
	},
});
