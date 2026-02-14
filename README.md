# ABAC Demo with OPA and MCP

This project demonstrates an Attribute-Based Access Control (ABAC) implementation using Open Policy Agent (OPA) and the Model Context Protocol (MCP).

## Components

- **OPA Server**: Runs as a Docker container, enforcing the policy defined in `policy.rego`.
- **Node.js Client (`client.js`)**: A simple script that directly queries OPA for authorization.
- **MCP Server (`mcp-server.js`)**: Implements an MCP server exposing a `delete_file` tool. It delegates authorization decisions to OPA.
- **MCP Client (`mcp-client.js`)**: Connects to the MCP server to verify the tool execution and authorization logic.

## Prerequisites

- [Docker](https://www.docker.com/)
- [Node.js](https://nodejs.org/) (v18+ recommended)

## Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start OPA Service:**
   ```bash
   docker-compose up -d
   ```
   This starts OPA on port 8181.

## Running the Demo

### 1. Direct OPA Check
Run the simple client to test OPA directly:
```bash
node client.js
```

### 2. MCP Integration
Run the MCP client to test the tool with authorization:
```bash
node mcp-client.js
```

## Policy
The authorization policy is defined in `policy.rego`.
- **Allowed**: User "alice" with role "dev" performing "delete_file" on paths starting with "/tmp/".
- **Denied**: Any other combination.

Try modifying `policy.rego` (e.g., change the required role) to see the effects. OPA updates the policy automatically via the volume mount (saves to the file may take a moment to propagate depending on Docker setup, restarting the container guarantees update).
