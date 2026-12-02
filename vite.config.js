
// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, "index.html"),
                login: resolve(__dirname, "login.html"),
                askForHelp: resolve(__dirname, "ask-for-help.html"),
                bluetooth: resolve(__dirname, "bluetooth.html"),
                calls: resolve(__dirname, "calls.html"),
                construction: resolve(__dirname, "construction.html"),
                contactMethod: resolve(__dirname, "contact-method.html"),
                eachcard: resolve(__dirname, "eachcard.html"),
                guide: resolve(__dirname, "guide.html"),
                helpTopics: resolve(__dirname, "help-topics.html"),
                requestConfirmation: resolve(__dirname, "request-confirmation.html"),
                reviewRequest: resolve(__dirname, "review-request.html")
            }
        }
    }
});
