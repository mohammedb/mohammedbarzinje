import { ImageResponse } from "next/og";
import { IconPlate } from "@/components/ui/art/icon-plate";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function IconLarge() {
  return new ImageResponse(<IconPlate width={size.width} />, size);
}
