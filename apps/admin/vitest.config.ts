import { fileURLToPath } from "node:url";
import { createVitestConfig } from "@jurukode/config/vitest.base";

export default createVitestConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
});
