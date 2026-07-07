"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

function getInitial(name?: string | null) {
  return name?.trim().charAt(0).toUpperCase() || "?";
}

type UserAvatarProps = {
  name?: string | null;
  image?: string | null;
  className?: string;
};

export function UserAvatar({ name, image, className }: UserAvatarProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(image) && !imageError;

  if (showImage) {
    return (
      <img
        src={image!}
        alt=""
        className={cn("rounded-full object-cover", className)}
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-full bg-primary/20 font-semibold text-primary",
        className
      )}
      aria-hidden
    >
      {getInitial(name)}
    </span>
  );
}
