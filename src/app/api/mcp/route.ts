/**
 * 🔌 AURELIA MCP API ENDPOINT
 * 
 * Single endpoint handling all MCP protocol operations:
 * - GET: Returns server capabilities and tool list
 * - POST: Handles JSON-RPC 2.0 requests (tools/list, tools/call, etc.)
 * 
 * This is the bridge between AI agents (Claude, GPT, etc.) and the platform.
 */

import { NextRequest, NextResponse } from 'next/server';
import { mcpServer, MCPRequest } from '@/lib/mcp-registry';

export const dynamic = 'force-static';

// ---------------------------------------------------------
// GET: Server Info & Capabilities
// ---------------------------------------------------------
export async function GET() {
  return NextResponse.json({
    name: 'AURELIA MCP Server',
    version: '1.0.0',
    protocol: '2024-11-05',
    capabilities: {
      tools: { listChanged: true },
      resources: { subscribe: false, listChanged: true },
      prompts: { listChanged: true },
    },
    constitution: 'Evidence-Led, Human-Governed, Privacy-First',
    endpoints: {
      'tools/list': 'List all available tools (built-in + GitHub marketplace)',
      'tools/call': 'Execute a tool with arguments',
      'resources/list': 'List available resources',
      'prompts/list': 'List available prompts',
    },
    discovery: {
      githubMarketplace: 'Dynamically discovers MCP-compatible tools from GitHub',
      builtinTools: 4,
    },
  });
}

// ---------------------------------------------------------
// POST: Handle JSON-RPC 2.0 MCP Requests
// ---------------------------------------------------------
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate JSON-RPC 2.0 format
    if (!body.jsonrpc || body.jsonrpc !== '2.0' || !body.method) {
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id: body.id || null,
          error: {
            code: -32600,
            message: 'Invalid Request: Must be JSON-RPC 2.0 with method field',
          },
        },
        { status: 400 }
      );
    }

    // Handle the request through MCP server
    const response = await mcpServer.handleRequest(body as MCPRequest);

    // Log the interaction (privacy-preserving)
    console.log(`[MCP] ${body.method} → ${response.error ? 'ERROR' : 'SUCCESS'}`);

    return NextResponse.json(response);
  } catch (error) {
    console.error('[MCP API] Error:', error);
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id: null,
        error: {
          code: -32700,
          message: 'Parse error',
          data: error instanceof Error ? error.message : 'Unknown error',
        },
      },
      { status: 500 }
      );
  }
}

// ---------------------------------------------------------
// OPTIONS: CORS for AI Agent Integration
// ---------------------------------------------------------
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
