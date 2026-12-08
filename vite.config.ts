// Slidev's dev server lets the browser keep its small generated loader files
// (the ones that pull in styles/index.css and global-top.vue) for a year.
// A browser that stored such a loader before the file it loads existed keeps
// using that empty copy after every server restart, so styles/index.css is
// silently skipped until it is edited again.
//
// This makes the browser check with the server on every load instead. Adding
// the plugin also changes the version stamp in those loader URLs, so copies
// that browsers have already stored are no longer used.
export default {
  plugins: [
    {
      name: 'keynote:no-stale-browser-cache',
      config: () => ({
        server: { headers: { 'Cache-Control': 'no-cache' } },
      }),
    },
  ],
}
