import { ImageResponse } from "next/og";
import { IconPlate } from "@/components/ui/art/icon-plate";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<IconPlate width={size.width} />, size);
}
