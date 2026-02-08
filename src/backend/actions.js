const fs = require('fs/promises');
const path = require('path');
const esbuild = require('esbuild');
const { constructWranglerConfig } = require('./wrangler-config');

class CloudworkerActions {
  constructor() {
    this.wranglerConfig = null;
  }

  async deploy(configPath) {
    try {
      // Read configuration
      const configFile = await fs.readFile(configPath, 'utf8');
      this.wranglerConfig = constructWranglerConfig(JSON.parse(configFile));

      // Build worker
      await this.buildWorker();

      // Deploy using Wrangler (placeholder - you'd need to integrate Wrangler CLI)
      console.log('Deploying worker...');
      // Wrangler deployment logic here
    } catch (error) {
      console.error('Deployment error:', error);
      throw error;
    }
  }

  async generateProject(projectName) {
    const projectPath = path.join(process.cwd(), projectName);
    
    // Create project directory
    await fs.mkdir(projectPath, { recursive: true });

    // Create basic worker template
    const workerTemplate = `
export default {
  async fetch(request, env, ctx) {
    return new Response('Hello, Cloudflare Workers!');
  }
}`;

    // Create wrangler.toml
    const wranglerConfig = `
name = "${projectName}"
main = "src/index.js"
compatibility_date = "2023-01-01"`;

    // Write files
    await fs.writeFile(path.join(projectPath, 'wrangler.toml'), wranglerConfig);
    await fs.mkdir(path.join(projectPath, 'src'), { recursive: true });
    await fs.writeFile(path.join(projectPath, 'src', 'index.js'), workerTemplate);

    console.log(`Project ${projectName} created successfully!`);
  }

  async buildWorker() {
    try {
      await esbuild.build({
        entryPoints: [this.wranglerConfig.main],
        bundle: true,
        format: 'esm',
        target: ['es2020'],
        outfile: 'dist/worker.js'
      });
    } catch (error) {
      console.error('Build error:', error);
      throw error;
    }
  }
}

module.exports = { CloudworkerActions };