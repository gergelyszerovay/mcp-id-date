import type { Server } from '@modelcontextprotocol/sdk/server/index.js';

export function setupMcpServerGracefulShutdown(server: Server) {
  process.on('SIGINT', () => {
    void (async () => {
      await server.close();
      process.exit(0);
    })();
  });
}
