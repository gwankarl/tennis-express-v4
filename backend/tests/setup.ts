import { afterEach } from "vitest";
import { closeTestServers } from "./helpers/test-servers.js";

afterEach(async () => {
  await closeTestServers();
});
