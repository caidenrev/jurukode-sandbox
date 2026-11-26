import { createVitestConfig } from "@jurukode/config/vitest.base";

export default createVitestConfig({
  test: {
    environment: "node",
  },
});
