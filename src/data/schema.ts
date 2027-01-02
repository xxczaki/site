import { DESCRIPTION, PERSON, PROFILES } from './person';

/** Structured data for search engines. */
export const getSchema = (site: URL) => {
	const person = { '@id': `${site.href}#person` };
	const website = { '@id': `${site.href}#website` };

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				...website,
				url: site.href,
				name: PERSON.name,
				alternateName: [PERSON.username, 'xxczaki.com'],
				inLanguage: 'en',
				publisher: person,
			},
			{
				'@type': 'ProfilePage',
				'@id': `${site.href}#webpage`,
				url: site.href,
				name: PERSON.name,
				description: DESCRIPTION,
				inLanguage: 'en',
				isPartOf: website,
				mainEntity: person,
			},
			{
				'@type': 'Person',
				...person,
				url: site.href,
				image: new URL('/me.jpg', site).href,
				name: PERSON.name,
				alternateName: [PERSON.username, 'Antoni Kepinski'],
				description: DESCRIPTION,
				jobTitle: PERSON.jobTitle,
				worksFor: [
					{ '@type': 'Organization', ...PERSON.employer },
					{
						'@type': 'Organization',
						// The same ID as in the structured data on parsify.eu.
						'@id': 'https://www.parsify.eu/#organization',
						name: 'Parsify',
						url: 'https://www.parsify.eu/',
					},
				],
				sameAs: Object.values(PROFILES),
			},
		],
	};
};
