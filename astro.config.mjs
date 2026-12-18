// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Ensure /resource/ directory also has index.html copied from resource.html so servers never show directory listing
function copyResourceIndexIntegration() {
  return {
    name: 'copy-resource-index',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const outDir = fileURLToPath(dir);
        const srcHtml = path.join(outDir, 'resource.html');
        const targetDir = path.join(outDir, 'resource');
        const targetHtml = path.join(targetDir, 'index.html');
        if (fs.existsSync(srcHtml)) {
          fs.mkdirSync(targetDir, { recursive: true });
          fs.copyFileSync(srcHtml, targetHtml);
        }
      }
    }
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://dubaicarrepairservice.com',
  trailingSlash: 'never',
  integrations: [copyResourceIndexIntegration()],
  build: {
    format: 'file',
    inlineStylesheets: 'always'
  },
  redirects: {
    '/service/car-ac-repair-dubai': '/car-ac-repair-dubai',
    '/service/car-battery-replacement-dubai': '/car-battery-replacement-dubai',
    '/service/car-engine-service-dubai': '/car-engine-service-dubai',
    '/service/car-inspection-dubai': '/car-inspection-dubai',
    '/service/car-maintenance-dubai': '/car-maintenance-dubai',
    '/service/engine-oil-change-dubai': '/engine-oil-change-dubai',
    '/service/mobile-car-repair-dubai': '/mobile-car-repair-dubai',
    '/service/roadside-assistance-dubai': '/roadside-assistance-dubai',
    '/service/tyre-replacement-dubai': '/tyre-replacement-dubai',
    '/locations/car-repair-al-satwa': '/car-repair-al-satwa',
    '/locations/car-repair-sheikh-zayed-road': '/car-repair-sheikh-zayed-road',
    '/resources': '/resource'
  }
});
