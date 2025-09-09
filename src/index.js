import createApp from "./app/app.js";
import { buildContainer } from "./container.js";
import { config } from "./config/index.js";

const deps = buildContainer();
const app = createApp(deps);

app.listen(config.port, () => {
  console.log(`✅ 서버 실행: http://localhost:${config.port}`);
});

// 테스트에서 supertest를 위해 앱을 재사용할 수 있도록 export
export default app;
