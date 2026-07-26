import { defineConfig } from 'vite'

// The dev server runs behind the Alloy preview proxy, which reaches the app
// through dynamically generated *.modal.host hostnames. Allow those hosts so
// Vite's host-header check does not block proxied requests.
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
})
