import {
  createUserWithEmailAndPasswordInput,
  CreateUserWithEmailAndPasswordInputType,
  loginUserWithEmailAndPasswordInput,
  loginUserWithEmailAndPasswordInputType,
} from "./model";
import { db, eq } from "@repo/database";
import { usersTable } from "@repo/database/models/user";
import { randomBytes, createHmac } from "node:crypto";

class UserService {
  private async getUserByEmail(email: string) {
    const isUser = await db.select().from(usersTable).where(eq(usersTable.email, email));
    if (!isUser || isUser.length === 0) {
      return null;
    }
    return isUser[0];
  }

  public async createUserWithEmailAndPassword(payload: CreateUserWithEmailAndPasswordInputType) {
    // validate data && check required field
    const { fullName, email, password } =
      await createUserWithEmailAndPasswordInput.parseAsync(payload);

    // check email exist or not
    // if email exist then return response "email exist"
    const isUser = await this.getUserByEmail(email);
    if (isUser) throw new Error(`User with this email ${email} already exists`);

    // else create salt and password convert into hash
    const salt = randomBytes(16).toString("hex");
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    // insert email and password and all of required field in database;
    const userInsertResult = await db
      .insert(usersTable)
      .values({
        fullName,
        email,
        salt,
        password: hash,
      })
      .returning({
        id: usersTable.id,
      });

    // if user create successfully then give a response "user create successfully"
    // else give a response error "something went wrong while creating user."

    if (!userInsertResult || userInsertResult.length === 0 || !userInsertResult[0]?.id)
      throw new Error("Something went wrong while creating user");

    return {
      id: userInsertResult[0].id,
    };
  }

  public async loginUserWithEmailAndPassword(payload: loginUserWithEmailAndPasswordInputType) {
    // validate payload
    const { email, password } = await loginUserWithEmailAndPasswordInput.parseAsync(payload);

    // check if user email exist or not
    const user = await this.getUserByEmail(email);

    if (!user || !user.salt) throw new Error(`Email or password is wrong..`);

    // convert payload password in hash
    const hash = createHmac("sha256", user.salt).update(password).digest("hex");

    // match user's password and convert hash password
    if (user.password !== hash) throw new Error(`Email or password is wrong..`);

    // check email is verified or not ?
    // if (!user.emailVerified) throw new Error(`Email is not verified`);

    if (
      !user.id ||
      !user.fullName ||
      !user.email ||
      user.emailVerified === null ||
      user.emailVerified === undefined ||
      !user.createdAt ||
      !user.updatedAt
    )
      throw new Error(`Something went wrong while getting user data`);

    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
    // if password match then return user object
    // else throw error
  }
}

export default UserService;
