import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        services: resolve(__dirname, 'services.html'),
        service: resolve(__dirname, 'service.html'),
        about: resolve(__dirname, 'about.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        project: resolve(__dirname, 'project.html'),
        discussProject: resolve(__dirname, 'discuss-project.html'),
        contact: resolve(__dirname, 'contact.html'),
        technologies: resolve(__dirname, 'technologies.html'),
        careers: resolve(__dirname, 'careers.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html')
      }
    }
  }
});
