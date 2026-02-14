import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function main() {
    const transport = new StdioClientTransport({
        command: "node",
        args: ["mcp-server.js"]
    });

    const client = new Client(
        {
            name: "ABAC Demo Client",
            version: "1.0.0",
        },
        {
            capabilities: {}
        }
    );

    await client.connect(transport);

    console.log("Connected to MCP server.");

    // Test Case 1: Allowed request
    try {
        console.log("\n--- Test Case 1: Allowed Request (/tmp/test.txt) ---");
        const result1 = await client.callTool({
            name: "delete_file",
            arguments: { path: "/tmp/test.txt" }
        });
        console.log("Result:", JSON.stringify(result1, null, 2));
    } catch (error) {
        console.error("Error calling tool:", error);
    }

    // Test Case 2: Denied request
    try {
        console.log("\n--- Test Case 2: Denied Request (/etc/passwd) ---");
        const result2 = await client.callTool({
            name: "delete_file",
            arguments: { path: "/etc/passwd" }
        });
        // Note: The server returns isError: true, which might throw depending on SDK version, 
        // or just return the result with isError property.
        console.log("Result:", JSON.stringify(result2, null, 2));
    } catch (error) {
        console.error("Error calling tool:", error);
    }

    await client.close();
}

main().catch(console.error);
