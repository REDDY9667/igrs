import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Local API development only. The production host must route /api/ec separately.
const proxy = process.env.EC_LOCAL_API === '1'
  ? { '/api/ec': 'http://127.0.0.1:8010' }
  : undefined

export default defineConfig({
  server: {
    proxy,
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        '**/.ec-private/**', '**/.venv/**', '**/backend/**',
      ],
    },
  },
  preview: { proxy },
  base: './',
  plugins: [react()],
})
