// A small Model Context Protocol server over stdio: JSON-RPC 2.0, one message per line.
// No SDK: the plugin has no runtime dependency, so it runs straight from a git clone or
// from the Claude Code plugin cache, where nothing runs `npm install`.

import { createInterface } from 'node:readline';
import { validate } from './validate.js';

// The protocol versions this server speaks, newest first.
export const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
const rpcResult = (id, result) => ({ jsonrpc: '2.0', id, result });

/**
 * Turn what a tool handler returns into an MCP tool result.
 * A handler returns { summary, data, isError }: the summary is read by people and
 * by the model, data is the structured result (also sent as JSON text for clients
 * that do not read structuredContent).
 */
export function toolResult({ summary, data, isError = false }) {
  const content = [{ type: 'text', text: summary }];
  if (data !== undefined) content.push({ type: 'text', text: JSON.stringify(data, null, 2) });
  const result = { content, isError };
  if (data !== undefined && data !== null && typeof data === 'object' && !Array.isArray(data)) {
    result.structuredContent = data;
  }
  return result;
}

export function createServer({ name, version, instructions, tools = [], resources = [], resourceTemplates = [] }) {
  const byName = new Map(tools.map((t) => [t.name, t]));
  const byUri = new Map(resources.map((r) => [r.uri, r]));

  async function callTool(params) {
    const tool = byName.get(params && params.name);
    if (!tool) return { error: [-32602, `Unknown tool: ${params && params.name}`] };
    const checked = validate(tool.inputSchema, params.arguments || {});
    if (checked.errors.length) {
      return { result: toolResult({ summary: `Invalid arguments for ${tool.name}: ${checked.errors.join('; ')}`, isError: true }) };
    }
    try {
      return { result: toolResult(await tool.handler(checked.value)) };
    } catch (e) {
      return { result: toolResult({ summary: `${tool.name} failed: ${e && e.message ? e.message : e}`, isError: true }) };
    }
  }

  /** Answer one parsed JSON-RPC message. Returns the response, or null for a notification. */
  async function handle(msg) {
    if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
      return msg && msg.id !== undefined ? rpcError(msg.id, -32600, 'Invalid request') : null;
    }
    const { id, method, params } = msg;
    const isNotification = id === undefined || id === null;
    if (isNotification) return null;

    switch (method) {
      case 'initialize': {
        const asked = params && params.protocolVersion;
        return rpcResult(id, {
          protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false, subscribe: false } },
          serverInfo: { name, version },
          ...(instructions ? { instructions } : {}),
        });
      }
      case 'ping':
        return rpcResult(id, {});
      case 'tools/list':
        return rpcResult(id, {
          tools: tools.map((t) => ({
            name: t.name,
            title: t.title,
            description: t.description,
            inputSchema: t.inputSchema,
            ...(t.annotations ? { annotations: t.annotations } : {}),
          })),
        });
      case 'tools/call': {
        const out = await callTool(params);
        return out.error ? rpcError(id, ...out.error) : rpcResult(id, out.result);
      }
      case 'resources/list':
        return rpcResult(id, {
          resources: resources.map((r) => ({ uri: r.uri, name: r.name, title: r.title, description: r.description, mimeType: r.mimeType })),
        });
      case 'resources/templates/list':
        return rpcResult(id, {
          resourceTemplates: resourceTemplates.map((t) => ({ uriTemplate: t.uriTemplate, name: t.name, title: t.title, description: t.description, mimeType: t.mimeType })),
        });
      case 'resources/read': {
        const uri = params && params.uri;
        const r = byUri.get(uri);
        const t = r ? null : resourceTemplates.find((x) => x.match(uri));
        if (!r && !t) return rpcError(id, -32002, `Resource not found: ${uri}`);
        try {
          const text = r ? await r.read() : await t.read(uri);
          return rpcResult(id, { contents: [{ uri, mimeType: (r || t).mimeType, text }] });
        } catch (e) {
          return rpcError(id, -32603, `Could not read ${uri}: ${e.message}`);
        }
      }
      case 'prompts/list':
        return rpcResult(id, { prompts: [] });
      default:
        return rpcError(id, -32601, `Method not found: ${method}`);
    }
  }

  /** Serve on a pair of streams (stdin/stdout by default) until the input ends. */
  function listen(input = process.stdin, output = process.stdout) {
    const rl = createInterface({ input, crlfDelay: Infinity });
    const send = (m) => output.write(`${JSON.stringify(m)}\n`);
    rl.on('line', async (line) => {
      if (!line.trim()) return;
      let msg;
      try {
        msg = JSON.parse(line);
      } catch {
        send(rpcError(null, -32700, 'Parse error'));
        return;
      }
      const batch = Array.isArray(msg) ? msg : [msg];
      for (const m of batch) {
        const res = await handle(m);
        if (res) send(res);
      }
    });
    return new Promise((resolve) => rl.on('close', resolve));
  }

  return { handle, listen };
}
