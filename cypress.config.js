import { defineConfig } from "cypress";

export default defineConfig({
  video: true, // saves a recording of each run in cypress/videos
  e2e: { baseUrl: "http://localhost:5173", supportFile: false },
});
