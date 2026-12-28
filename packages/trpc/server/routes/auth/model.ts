import { z } from "zod";

export const createUserWithEmailAndPasswordInput = z.object({
  fullName: z.string().describe("The full name of the user"),
  email: z.email().describe("Email of the user"),
  password: z.string().describe("Password of the user"),
});

export const createUserWithEmailAndPasswordOutput = z.object({
  id: z.string().describe("id of the user"),
});

export const loginUserWithEmailAndPasswordInput = z.object({
  email: z.email().describe("Email of the user"),
  password: z.string().describe("Password of the user"),
});

export const loginUserWithEmailAndPasswordOutput = z.object({
  id: z.string().describe("id of the user"),
  fullName: z.string().describe("The full name of the user"),
  email: z.email().describe("Email of the user"),
  emailVerified: z.boolean().describe("Whether the user's email is verified"),
  createdAt: z.date().describe("When the user was created"),
  updatedAt: z.date().describe("When the user was last updated"),
});
