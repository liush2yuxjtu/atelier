module.exports = {
  apps: [
    {
      name: 'labdesign',
      cwd: 'C:\\inetpub\\wwwroot\\atelier',
      script: 'node_modules\\next\\dist\\bin\\next',
      args: 'start --port 43173 --hostname 127.0.0.1',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: '43173',
        // Optional: set OPENROUTER_API_KEY / ANTHROPIC_API_KEY / OPENAI_API_KEY
        // for a server-side default. Users can also paste a key in the studio Settings (BYOK).
      },
    },
  ],
};
