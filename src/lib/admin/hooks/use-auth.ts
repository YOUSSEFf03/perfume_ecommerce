"use client";

import { useMutation } from "@tanstack/react-query";
import * as authApi from "@/lib/admin/api/auth";

export function useLogin() {
  return useMutation({
    mutationFn: authApi.login,
  });
}

export function useLogout() {
  return useMutation({
    mutationFn: authApi.logout,
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: authApi.changePassword,
  });
}
