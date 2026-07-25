"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, ImagePlus, RotateCw, Trash2, UploadCloud } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export interface ExistingImage {
  id: string;
  url: string;
}

interface PendingUpload {
  localId: string;
  file: File;
  previewUrl: string;
  progress: number;
  status: "uploading" | "error" | "done";
  error?: string;
}

export function UploadDropzone({
  images,
  onReorder,
  onUpload,
  onDeleteExisting,
  disabled = false,
  disabledHint,
  maxFiles = 12,
}: {
  images: ExistingImage[];
  onReorder: (orderedIds: string[]) => void;
  onUpload: (file: File, onProgress: (percent: number) => void) => Promise<void>;
  onDeleteExisting: (id: string) => Promise<unknown>;
  disabled?: boolean;
  disabledHint?: string;
  maxFiles?: number;
}) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [pending, setPending] = useState<PendingUpload[]>([]);
  const previousImageCount = useRef(images.length);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  useEffect(() => {
    if (images.length > previousImageCount.current) {
      const grown = images.length - previousImageCount.current;
      setPending((prev) => {
        const done = prev.filter((p) => p.status === "done");
        const toRemove = new Set(done.slice(0, grown).map((p) => p.localId));
        return prev.filter((p) => !toRemove.has(p.localId));
      });
    }
    previousImageCount.current = images.length;
  }, [images.length]);

  function startUpload(file: File) {
    const localId = `${file.name}-${file.size}-${Date.now()}-${Math.random()}`;
    const previewUrl = URL.createObjectURL(file);
    setPending((prev) => [...prev, { localId, file, previewUrl, progress: 0, status: "uploading" }]);
    runUpload(localId, file);
  }

  function runUpload(localId: string, file: File) {
    setPending((prev) =>
      prev.map((p) => (p.localId === localId ? { ...p, status: "uploading", progress: 0, error: undefined } : p)),
    );
    onUpload(file, (percent) => {
      setPending((prev) => prev.map((p) => (p.localId === localId ? { ...p, progress: percent } : p)));
    })
      .then(() => {
        setPending((prev) => prev.map((p) => (p.localId === localId ? { ...p, status: "done", progress: 100 } : p)));
      })
      .catch((error: unknown) => {
        setPending((prev) =>
          prev.map((p) =>
            p.localId === localId
              ? { ...p, status: "error", error: error instanceof Error ? error.message : "Upload failed." }
              : p,
          ),
        );
      });
  }

  function handleFiles(fileList: FileList | null) {
    if (!fileList || disabled) return;
    const remainingSlots = maxFiles - images.length - pending.length;
    const files = Array.from(fileList).slice(0, Math.max(remainingSlots, 0));

    for (const file of files) {
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        setPending((prev) => [
          ...prev,
          {
            localId: `${file.name}-${Date.now()}-${Math.random()}`,
            file,
            previewUrl: "",
            progress: 0,
            status: "error",
            error: "Only JPEG, PNG or WEBP images are allowed.",
          },
        ]);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setPending((prev) => [
          ...prev,
          {
            localId: `${file.name}-${Date.now()}-${Math.random()}`,
            file,
            previewUrl: "",
            progress: 0,
            status: "error",
            error: "File is larger than 5MB.",
          },
        ]);
        continue;
      }
      startUpload(file);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = images.findIndex((image) => image.id === active.id);
    const newIndex = images.findIndex((image) => image.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    onReorder(arrayMove(images, oldIndex, newIndex).map((image) => image.id));
  }

  const canAddMore = images.length + pending.length < maxFiles;

  return (
    <div className="space-y-4">
      {!disabled && canAddMore && (
        <label
          htmlFor={inputId}
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragOver(false);
            handleFiles(event.dataTransfer.files);
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-8 text-center transition-colors",
            dragOver ? "border-gold bg-accent/10" : "border-border hover:border-gold/60 hover:bg-muted/50",
          )}
        >
          <UploadCloud className="size-6 text-muted-foreground" />
          <p className="text-sm text-foreground">
            <span className="font-medium text-gold-dark">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-muted-foreground">JPEG, PNG or WEBP — up to 5MB each</p>
          <input
            ref={fileInputRef}
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="sr-only"
            onChange={(event) => {
              handleFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </label>
      )}

      {disabled && disabledHint && (
        <p className="rounded-xl border border-dashed border-border px-6 py-8 text-center text-sm text-muted-foreground">
          {disabledHint}
        </p>
      )}

      {(images.length > 0 || pending.length > 0) && (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={images.map((i) => i.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {images.map((image) => (
                <SortableImageTile
                  key={image.id}
                  image={image}
                  onDelete={() => onDeleteExisting(image.id)}
                />
              ))}
              {pending.map((item) => (
                <PendingImageTile
                  key={item.localId}
                  item={item}
                  onRetry={() => runUpload(item.localId, item.file)}
                  onRemove={() => setPending((prev) => prev.filter((p) => p.localId !== item.localId))}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {images.length === 0 && pending.length === 0 && disabled && (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border px-6 py-8 text-center text-muted-foreground">
          <ImagePlus className="size-6" />
          <p className="text-sm">No images yet.</p>
        </div>
      )}
    </div>
  );
}

function SortableImageTile({
  image,
  onDelete,
}: {
  image: ExistingImage;
  onDelete: () => Promise<unknown>;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: image.id,
  });
  const [deleting, setDeleting] = useState(false);

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "group relative aspect-square overflow-hidden rounded-xl border border-border bg-muted",
        isDragging && "z-10 opacity-70 shadow-lg",
      )}
    >
      <Image src={image.url} alt="" fill sizes="200px" className="object-cover" />
      <div className="absolute inset-0 flex items-start justify-between bg-gradient-to-b from-black/40 via-transparent to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder"
          className="flex size-6 cursor-grab items-center justify-center rounded-md bg-white/90 text-foreground active:cursor-grabbing"
        >
          <GripVertical className="size-3.5" />
        </button>
        <Button
          type="button"
          variant="destructive"
          size="icon-xs"
          className="bg-white/90 hover:bg-white"
          disabled={deleting}
          onClick={() => {
            setDeleting(true);
            onDelete().catch(() => setDeleting(false));
          }}
          aria-label="Delete image"
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}

function PendingImageTile({
  item,
  onRetry,
  onRemove,
}: {
  item: PendingUpload;
  onRetry: () => void;
  onRemove: () => void;
}) {
  useEffect(() => {
    return () => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    };
  }, [item.previewUrl]);

  return (
    <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
      {item.previewUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- ephemeral blob: preview, not eligible for next/image
        <img src={item.previewUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/50 p-3 text-center">
        {item.status === "uploading" && (
          <>
            <Progress value={item.progress} className="w-full [&_[data-slot=progress-track]]:bg-white/30" />
            <span className="text-xs text-white">{item.progress}%</span>
          </>
        )}
        {item.status === "error" && (
          <>
            <p className="text-xs text-white">{item.error ?? "Upload failed."}</p>
            <div className="flex gap-2">
              <Button type="button" size="icon-xs" variant="secondary" onClick={onRetry} aria-label="Retry upload">
                <RotateCw className="size-3.5" />
              </Button>
              <Button type="button" size="icon-xs" variant="destructive" onClick={onRemove} aria-label="Remove">
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          </>
        )}
        {item.status === "done" && <span className="text-xs text-white">Uploaded</span>}
      </div>
    </div>
  );
}
