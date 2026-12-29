import { existsSync } from "node:fs";
import { join } from "node:path";

export function getLocalImage(
  imagePath: string
): string | undefined {
  const extensions = ["webp", "jpg", "jpeg", "png"];

  for (const extension of extensions) {
    const src = `${imagePath}.${extension}`;

    const absolutePath = join(
      process.cwd(),
      "public",
      src.slice(1)
    );

    if (existsSync(absolutePath)) {
      return src;
    }
  }

  return undefined;
}