import type { BaseResponse } from "@/types/response";
import { z } from "zod";
import type { LoginResponse } from "./auth.type";
import { globalInstance } from "@/lib/axios";

export const authSchema = z.object({
  name: z.string().min(1, "name is required"),
  email: z.string().min(1, "email is required"),
  password: z.string().min(1, "password is required"),
  role: z.enum(["admin", "customer"]),
});

export const loginSchema = authSchema.omit({ name: true });

export type LoginValues = z.infer<typeof loginSchema>;

export const login = async (
  data: LoginValues,
): Promise<BaseResponse<LoginResponse>> =>
  globalInstance.post("/auth/login", data).then((res) => res.data);
