import { spawn } from 'child_process';

console.log('Starting Backend Server...');
// Using shell: true helps avoid issues with path resolution and file permissions on Windows
const server = spawn('node', ['server/server.js'], { stdio: 'inherit', shell: true });

console.log('Starting Frontend (Vite)...');
// Using shell: true allows us to just use 'npm' and let the shell resolve .cmd/executable
const vite = spawn('npm', ['run', 'dev'], { stdio: 'inherit', shell: true });

server.on('close', (code) => console.log(`Server exited with code ${code}`));
vite.on('close', (code) => console.log(`Vite exited with code ${code}`));

process.on('SIGINT', () => {
    server.kill();
    vite.kill();
    process.exit();
});
