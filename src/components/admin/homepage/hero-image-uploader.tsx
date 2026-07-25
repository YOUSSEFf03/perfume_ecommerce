"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ImagePlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useUploadHeroImage } from "@/lib/admin/hooks/use-site-settings";
import { getFriendlyErrorMessage } from "@/lib/admin/api/errors";
import { resolveImageUrl } from "@/lib/api/images";

export function HeroImageUploader({ currentPath }: { currentPath: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState(0);
  const uploadHeroImage = useUploadHeroImage();

  function handleFile(file: File) {
    setProgress(0);
    uploadHeroImage.mutate(
      { file, onProgress: setProgress },
      {
        onSuccess: () => toast.success("Hero image updated."),
        onError: (error) => toast.error(getFriendlyErrorMessage(error)),
      },
    );
  }

  return (
    <div className="space-y-3">
      {currentPath && (
        <div className="relative aspect-video w-full max-w-md overflow-hidden rounded-xl border border-border bg-muted">
          <Image src={resolveImageUrl(currentPath)} alt="Hero background" fill sizes="400px" className="object-cover" />
        </div>
      )}

      <div className="flex items-center gap-3">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) handleFile(file);
            event.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          disabled={uploadHeroImage.isPending}
        >
          {uploadHeroImage.isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ImagePlus className="size-4" />
          )}
          {currentPath ? "Replace image" : "Upload image"}
        </Button>
        {uploadHeroImage.isPending && <Progress value={progress} className="max-w-[180px] flex-1" />}
      </div>
      <p className="text-xs text-muted-foreground">JPEG, PNG or WEBP — up to 5MB.</p>
    </div>
  );
}
