#!/usr/bin/env node

/**
 * @fileoverview Development script to run all workspaces in parallel using concurrently
 * 
 * This script reads workspace configurations from config.json and automatically starts
 * development servers for all specified workspaces in parallel. Each workspace's name
 * is automatically read from its package.json file.
 * 
 * @example
 * // Configuration is stored in config.json:
 * {
 *   "workspaces": [
 *     { "workspace": "packages/core-lib", "color": "yellow" },
 *     { "workspace": "examples/react-app", "color": "green" }
 *   ]
 * }
 * 
 * @requires concurrently - Must be installed as a devDependency
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Loads workspace configuration from config.json file.
 * 
 * @returns {Array<{workspace: string, color: string}>} Array of workspace configurations
 */
function loadConfig() {
  const configPath = path.join(__dirname, 'config.json');
  
  if (!fs.existsSync(configPath)) {
    console.error(`Error: config.json not found at ${configPath}`);
    process.exit(1);
  }
  
  try {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    return config.workspaces || [];
  } catch (error) {
    console.error(`Error: Failed to parse config.json: ${error.message}`);
    process.exit(1);
  }
}

/**
 * Reads the package name from a workspace's package.json file.
 * 
 * @param {string} workspace - The workspace path
 * @returns {string|null} The package name or null if package.json doesn't exist
 */
function getWorkspaceName(workspace) {
  const packageJsonPath = path.join(__dirname, '..', '..', workspace, 'package.json');
  
  if (!fs.existsSync(packageJsonPath)) {
    console.warn(`Warning: ${packageJsonPath} not found, skipping ${workspace}`);
    return null;
  }
  
  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    return packageJson.name || workspace.split('/').pop();
  } catch (error) {
    console.warn(`Warning: Failed to parse ${packageJsonPath}, skipping ${workspace}`);
    return null;
  }
}

/**
 * Processes the workspace configuration and builds the concurrently arguments.
 * 
 * @param {Array<{workspace: string, color: string}>} config - Workspace configuration array
 * @returns {{commands: string[], names: string, colors: string}} Object with commands, names, and colors for concurrently
 */
function buildConcurrentlyArgs(config) {
  const configs = config.map(({ workspace, color }) => {
    const name = getWorkspaceName(workspace);
    
    if (!name) {
      return null;
    }
    
    return {
      workspace,
      name,
      color
    };
  }).filter(Boolean);

  const commands = configs.map(config => `npm run dev --workspace=${config.workspace}`);
  const names = configs.map(config => config.name).join(',');
  const colors = configs.map(config => config.color).join(',');

  return { commands, names, colors };
}

/**
 * Main function that runs concurrently with all configured workspaces.
 */
function main() {
  const workspaceConfig = loadConfig();
  const { commands, names, colors } = buildConcurrentlyArgs(workspaceConfig);

  if (commands.length === 0) {
    console.error('No valid workspaces found to run.');
    process.exit(1);
  }

  // Build the concurrently command with properly quoted commands
  const concurrentlyArgs = [
    '--names', names,
    '--prefix-colors', colors,
    ...commands.map(cmd => `"${cmd}"`)
  ];

  const args = [
    'exec',
    '--',
    'concurrently',
    ...concurrentlyArgs
  ];

  const npm = spawn('npm', args, {
    stdio: 'inherit',
    shell: true,
    cwd: path.join(__dirname, '..', '..')
  });

  npm.on('close', (code) => {
    process.exit(code);
  });

  npm.on('error', (error) => {
    console.error('Failed to start npm:', error);
    process.exit(1);
  });
}

main();
