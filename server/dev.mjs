import { spawn } from 'node:child_process'

const api = spawn(process.execPath, ['server/index.mjs'], {
  stdio: 'inherit',
  env: { ...process.env, PORT: process.env.API_PORT || '8787' },
})
const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '0.0.0.0', '--port', process.env.VITE_PORT || '3002'], {
  stdio: 'inherit',
  env: process.env,
})

function stop(signal = 'SIGTERM') {
  api.kill(signal)
  vite.kill(signal)
}
process.on('SIGINT', () => { stop('SIGINT'); process.exit(0) })
process.on('SIGTERM', () => { stop('SIGTERM'); process.exit(0) })
api.on('exit', (code) => { if (code && code !== 0) { vite.kill(); process.exit(code) } })
vite.on('exit', (code) => { if (code && code !== 0) { api.kill(); process.exit(code) } })
