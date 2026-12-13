import { ImageResponse } from "next/og";
import { IconPlate } from "@/components/ui/art/icon-plate";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<IconPlate width={size.width} />, size);
}
