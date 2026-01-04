import { decode } from '@toon-format/toon';

/**
 * Vite plugin for importing .toon files
 * @param {Object} options - Plugin options
 * @returns {import('vite').Plugin}
 */
export default function toonPlugin(options = {}) {
	return {
		name: 'vite-plugin-toon',
		transform(src, id) {
			if (id.endsWith('.toon')) {
				const result = decode(src);
				return {
					code: `export default ${JSON.stringify(result)};`,
					map: null
				};
			}
		}
	};
}
