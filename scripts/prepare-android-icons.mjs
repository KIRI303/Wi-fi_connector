import { copyFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceRoot = path.resolve("src-tauri/icons/android");
const resourceRoot = path.resolve("src-tauri/gen/android/app/src/main/res");
const densities = ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"];

for (const density of densities) {
  const resourceDir = path.join(resourceRoot, `mipmap-${density}`);
  await mkdir(resourceDir, { recursive: true });
  await copyFile(
    path.join(sourceRoot, `mipmap-${density}/ic_launcher_monochrome.png`),
    path.join(resourceDir, "ic_launcher_monochrome.png"),
  );
}

const adaptiveIcon = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
  <background android:drawable="@drawable/ic_launcher_background"/>
  <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>
</adaptive-icon>
`;
const adaptiveIconDir = path.join(resourceRoot, "mipmap-anydpi-v26");
await mkdir(adaptiveIconDir, { recursive: true });
await writeFile(path.join(adaptiveIconDir, "ic_launcher.xml"), adaptiveIcon);
await writeFile(path.join(adaptiveIconDir, "ic_launcher_round.xml"), adaptiveIcon);
