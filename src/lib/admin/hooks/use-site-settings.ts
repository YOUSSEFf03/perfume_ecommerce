"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as siteSettingsApi from "@/lib/admin/api/site-settings";
import { adminQueryKeys } from "./query-keys";

export function useSiteSettingsQuery() {
  return useQuery({
    queryKey: adminQueryKeys.siteSettings(),
    queryFn: siteSettingsApi.getSiteSettings,
  });
}

export function useUpdateSiteSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: siteSettingsApi.updateSiteSettings,
    onSuccess: (data) => {
      queryClient.setQueryData(adminQueryKeys.siteSettings(), data);
    },
  });
}

export function useUploadHeroImage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, onProgress }: { file: File; onProgress?: (percent: number) => void }) =>
      siteSettingsApi.uploadHeroImage(file, onProgress),
    onSuccess: (data) => {
      queryClient.setQueryData(adminQueryKeys.siteSettings(), data);
    },
  });
}
