module.exports = {
  apps: [
    {
      name: "museum-gumuk-pasir",
      cwd: __dirname,
      script: "./server.mjs",
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      restart_delay: 3000,
      watch: false,
      env: {
        NODE_ENV: "production",
        HOST: "0.0.0.0",
        PORT: "8001",
      },
    },
  ],
};
