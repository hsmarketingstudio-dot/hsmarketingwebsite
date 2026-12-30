
import { defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
    server: {
        host: "0.0.0.0",
        port: 5176,
        strictPort: true,
        proxy: {
            "/api": {
                target: "https://hsmarketingwebsite.vercel.app",
                changeOrigin: true,
                secure: true
            }
        }
    },

    build: {
        outDir: "dist",
        emptyOutDir: true,

        rollupOptions: {
            input: {
                main: resolve(projectRoot, "index.html"),
                admin: resolve(projectRoot, "admin/index.html"),
                dashboard: resolve(projectRoot, "admin/dashboard.html"),
                services: resolve(projectRoot, "admin/services.html"),
                media: resolve(projectRoot, "admin/media.html"),
                websiteManagement: resolve(projectRoot, "admin/website-management.html"),
                inquiries: resolve(projectRoot, "admin/inquiries.html"),
                projects: resolve(projectRoot, "admin/projects.html")
            }
        }
    }
});
