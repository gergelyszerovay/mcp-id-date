/**
 * Command line arguments for application configuration
 */
export type CliArgs = {
  /** Whether to enable HTTP transport */
  enableHttpTransport: boolean;
  /** Whether to enable stdio transport */
  enableStdioTransport: boolean;
  /** Whether to enable REST server */
  enableRestServer: boolean;
  /** Port for MCP HTTP server */
  mcpHttpPort: number;
  /** Port for REST HTTP server */
  restHttpPort: number;
  /** Path to the file used for tracking the last generated ID */
  idCounterFile: string;
};
