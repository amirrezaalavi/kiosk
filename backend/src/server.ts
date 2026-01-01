import { createApp } from "./app";
import { env } from "./modules/shared/config/env";

const app = createApp();

app.listen(env.PORT, () => {
  console.log(
    `[backend] ${env.APP_NAME} listening on port ${env.PORT} (${env.NODE_ENV})`
  );
});
