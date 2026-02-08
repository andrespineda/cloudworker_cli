#!/usr/bin/env node
import commandLineArgs from 'command-line-args';
import CLITool from '../backend/cli-core.js';

const optionDefinitions = [
  { name: 'config', alias: 'c', type: String },
  { name: 'verbose', alias: 'v', type: Boolean },
  { name: 'help', alias: 'h', type: Boolean }
];

async function main() {
  try {
    const options = commandLineArgs(optionDefinitions);

    if (options.help) {
      console.log(`
CloudWorker CLI

Usage:
  cloudworker-cli -c <config_path> [-v]

Options:
  -c, --config    Path to worker configuration file
  -v, --verbose   Enable verbose logging
  -h, --help      Show this help message
`);
      return;
    }

    if (!options.config) {
      console.error('Error: Configuration file path is required. Use -h for help.');
      process.exit(1);
    }

    const cliTool = await CLITool.initialize();
    
    const result = await cliTool.processConfig(options.config);
    
    if (options.verbose) {
      console.log('Detailed Configuration:', JSON.stringify(result, null, 2));
    }
  } catch (error) {
    console.error('CLI Execution Error:', error);
    process.exit(1);
  }
}

main().catch(console.error);