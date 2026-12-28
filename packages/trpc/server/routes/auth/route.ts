import { userService } from "../../services/index";
import { publicProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import {
  createUserWithEmailAndPasswordInput,
  createUserWithEmailAndPasswordOutput,
  loginUserWithEmailAndPasswordInput,
  loginUserWithEmailAndPasswordOutput,
} from "./model";

const getPath = generatePath("/authentication");
const TAGS = ["Authentication"];

export const authRouter = router({
  createUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: getPath("/createUserWithEmailAndPassword"),
        tags: TAGS,
      },
    })
    .input(createUserWithEmailAndPasswordInput)
    .output(createUserWithEmailAndPasswordOutput)
    .mutation(async ({ input }) => {
      const { fullName, email, password } = input;
      const { id } = await userService.createUserWithEmailAndPassword({
        fullName,
        email,
        password,
      });
      return { id };
    }),
  loginUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: getPath("/loginUserWithEmailAndPassword"),
        tags: TAGS,
      },
    })
    .input(loginUserWithEmailAndPasswordInput)
    .output(loginUserWithEmailAndPasswordOutput)
    .mutation(async ({ input }) => {
      const { email, password } = input;
      const user = await userService.loginUserWithEmailAndPassword({
        email,
        password,
      });
      return user;
    }),
});
