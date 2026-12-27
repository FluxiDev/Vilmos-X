import { defineConfig } from "eslint/config";
export default defineConfig([{ ignores: ["dist/**", ".output/**", "src/routeTree.gen.ts"] }]);
