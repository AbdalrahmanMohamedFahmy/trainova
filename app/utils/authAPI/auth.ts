import { axiosInstance } from "../axiosInstances/axiosInstance";

import type {
  ApiResponse,
  LoginRequest,
  LoginResponseData,
  PasswordResetRequest,
} from "@/app/types/authTypes";

// ============================================================
// LOGIN
// POST /api/Authentication/login
// ============================================================

export const login = async (data: LoginRequest): Promise<LoginResponseData> => {
  const res = await axiosInstance.post<ApiResponse<LoginResponseData>>(
    "/Authentication/login",
    data
  );
  return res.data.data;
};

// ============================================================
// FORGOT PASSWORD — request reset token
// POST /api/Authentication/Token/{type}
// type = "passwordReset"
// Body: email as plain string
// ============================================================

export const requestPasswordResetToken = async (
  email: string
): Promise<string> => {
  const res = await axiosInstance.post<ApiResponse<string>>(
    "/Authentication/Token/PasswordReset",
    email,
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data.data;
};

// ============================================================
// RESET PASSWORD
// PUT /api/Authentication/resetpassword
// ============================================================

export const resetPassword = async (
  data: PasswordResetRequest
): Promise<void> => {
  await axiosInstance.put("/Authentication/resetpassword", data);
};

// ============================================================
// CONFIRM EMAIL
// POST /api/Authentication/confirmemail
// Body: confirmation token as plain string
// ============================================================

export const confirmEmail = async (token: string): Promise<void> => {
  await axiosInstance.post("/Authentication/confirmemail", token, {
    headers: { "Content-Type": "application/json" },
  });
};
