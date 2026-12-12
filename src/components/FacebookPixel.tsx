"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/fbPixel";

export default function FacebookPixel({ pixelId }: { pixelId?: string }) {
  const pathname = usePathname();

  useEffect(() => {
    trackPageView(pixelId);
  }, [pixelId, pathname]);

  return null;
}
