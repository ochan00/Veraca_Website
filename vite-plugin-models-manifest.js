import fs from 'fs';
import path from 'path';

const MODELS_DIR = 'public/models';
const MANIFEST = 'manifest.json';
const GLB_EXT = /\.(glb|gltf)$/i;

function scanModels(root) {
  const dir = path.resolve(root, MODELS_DIR);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    return [];
  }
  return fs
    .readdirSync(dir)
    .filter((f) => GLB_EXT.test(f) && f !== MANIFEST)
    .map((f) => ({
      name: f.replace(GLB_EXT, ''),
      file: f,
      url: `/models/${f}`,
    }));
}

function writeManifest(root) {
  const models = scanModels(root);
  const manifestPath = path.resolve(root, MODELS_DIR, MANIFEST);
  fs.writeFileSync(manifestPath, JSON.stringify({ models, updatedAt: Date.now() }, null, 2));
  return models;
}

export function modelsManifestPlugin() {
  let root = process.cwd();

  return {
    name: 'veraca-models-manifest',
    configResolved(config) {
      root = config.root;
      writeManifest(root);
    },
    configureServer(server) {
      const modelsPath = path.resolve(root, MODELS_DIR);
      fs.mkdirSync(modelsPath, { recursive: true });

      server.watcher.add(modelsPath);
      server.watcher.on('add', (file) => {
        if (GLB_EXT.test(file)) {
          writeManifest(root);
          server.ws.send({ type: 'custom', event: 'veraca:models-updated' });
        }
      });
      server.watcher.on('unlink', (file) => {
        if (GLB_EXT.test(file)) {
          writeManifest(root);
          server.ws.send({ type: 'custom', event: 'veraca:models-updated' });
        }
      });

      server.middlewares.use('/api/models', (_req, res) => {
        const models = scanModels(root);
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ models, updatedAt: Date.now() }));
      });
    },
    buildStart() {
      writeManifest(root);
    },
  };
}
