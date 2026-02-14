import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import http from 'http';

// Create an MCP server instance
const server = new McpServer({
    name: "ABAC Demo Server",
    version: "1.0.0"
});

// Helper function to query OPA
function checkAuthorization(user, role, action, path) {
    return new Promise((resolve, reject) => {
        const payload = {
            "input": {
                "subject": { "user": user, "role": role },
                "action": action,
                "resource": { "path": path }
            }
        };

        const data = JSON.stringify(payload);
        const options = {
            hostname: 'localhost',
            port: 8181,
            path: '/v1/data/abac_demo/allow',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const response = JSON.parse(body);
                    resolve(response.result === true);
                } catch (e) {
                    reject(e);
                }
            });
        });

        req.on('error', (error) => reject(error));
        req.write(data);
        req.end();
    });
}

// Register the delete_file tool
server.tool(
    "delete_file",
    { path: z.string() },
    async ({ path }) => {
        // Hardcoded context for this demo
        // In a real scenario, this might come from the connection init data or a token
        const user = "alice";
        const role = "dev";

        try {
            const allowed = await checkAuthorization(user, role, "delete_file", path);

            if (allowed) {
                return {
                    content: [{ type: "text", text: `Successfully deleted file at ${path}` }]
                };
            } else {
                return {
                    isError: true,
                    content: [{ type: "text", text: `Permission denied: Cannot delete file at ${path}` }]
                };
            }
        } catch (error) {
            return {
                isError: true,
                content: [{ type: "text", text: `Authorization check failed: ${error.message}` }]
            };
        }
    }
);

// Connect via Stdio
const transport = new StdioServerTransport();
await server.connect(transport);
