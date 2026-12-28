import { authRouter } from "./routes/auth/route";
import { publicProcedure, router } from "./trpc";

export const serverRouter = router({
  health: publicProcedure.query(async () => {}),
  auth: authRouter,
});

export { createContext } from "./context";
export type ServerRouter = typeof serverRouter;
