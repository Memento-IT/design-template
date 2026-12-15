import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        // The profile, the theme's checks and the site's settings, in node.
        include: ["test/**/*.spec.ts"],
        environment: "node",
        // The kit is TypeScript source: Vitest compiles it rather than hand it to Node
        // (@memento/ui/vite says the same for an app's tests).
        server: { deps: { inline: ["@memento/ui"] } }
    }
});
