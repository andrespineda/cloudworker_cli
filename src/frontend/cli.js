#!/usr/bin/env node

const { program } = require('commander');
const { CloudworkerActions } = require('../backend/actions');

program
  .version('1.0.0')
  .description('Cloudflare Workers CLI Tool');

program
  .command('deploy')
  .description('Deploy a worker')
  .option('-c, --config <path>', 'Path to configuration file')
  .action(async (options) => {
    try {
      const actions = new CloudworkerActions();
      await actions.deploy(options.config);
    } catch (error) {
      console.error('Deployment failed:', error);
      process.exit(1);
    }
  });

program
  .command('generate')
  .description('Generate a new worker project')
  .option('-n, --name <name>', 'Project name')
  .action(async (options) => {
    try {
      const actions = new CloudworkerActions();
      await actions.generateProject(options.name);
    } catch (error) {
      console.error('Project generation failed:', error);
      process.exit(1);
    }
  });

program.parse(process.argv);