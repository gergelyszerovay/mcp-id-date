/**
 * Returns the usage text for the CLI help message
 *
 * @returns Formatted usage text string
 */
export function getUsageText(): string {
  return `
MCP server with code agent capabilities.

Options
  --enableHttpTransport      Enable HTTP transport [default: false]
  --enableStdioTransport     Enable stdio transport [default: true]
  --enableRestServer         Enable REST API server [default: false]
  --mcpHttpPort=<port>       Port for MCP HTTP server [default: 3001]
  --restHttpPort=<port>      Port for REST HTTP server [default: 3002]
  --idCounterFile=<path>     Path to the file used for tracking the last generated ID [default: /workspace/last-tag-id.txt]
  --help                     Show this help message

Examples
  $ mcp-server --enableHttpTransport
  $ mcp-server --mcpHttpPort=3005 --restHttpPort=3006
  $ mcp-server --idCounterFile=./my-counter.txt
`;
}
