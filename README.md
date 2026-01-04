# vite-plugin-toon

A Vite plugin for importing `.toon` files. This plugin allows you to import TOON format files directly in your Vite projects.

## Installation

```sh
npm install vite-plugin-toon
# or
pnpm add vite-plugin-toon
# or
yarn add vite-plugin-toon
# or
bun add vite-plugin-toon
```

## Usage

Add the plugin to your `vite.config.js`:

```js
import { defineConfig } from 'vite';
import toonPlugin from 'vite-plugin-toon';

export default defineConfig({
	plugins: [toonPlugin()]
});
```

Now you can import `.toon` files in your code:

```js
import data from './path/to/file.toon';
console.log(data); // Decoded TOON data
```

## License

MIT
