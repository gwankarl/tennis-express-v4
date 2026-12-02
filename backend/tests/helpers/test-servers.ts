import type { Server } from "node:http";

const activeTestServers = new Set<Server>();

export function registerTestServer<T extends Server>(server: T): T {
  activeTestServers.add(server);
  return server;
}

export async function closeTestServers(): Promise<void> {
  const serversToClose = [...activeTestServers];
  activeTestServers.clear();

  const results = await Promise.allSettled(
    serversToClose.map(
      (server) =>
        new Promise<void>((resolve, reject) => {
          if (!server.listening) {
            resolve();
            return;
          }

          server.close((error) => {
            if (error) {
              reject(error);
            } else {
              resolve();
            }
          });
        }),
    ),
  );

  const errors = results
    .filter((result): result is PromiseRejectedResult => result.status === "rejected")
    .map((result) => result.reason);

  if (errors.length > 0) {
    throw new AggregateError(errors, "Failed to close one or more test servers.");
  }
}
