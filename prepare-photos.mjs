import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import sharp from "sharp";

const folder = "foto udara gumuk pasir";
const output = "public/aerial";
const photos = [];
await mkdir(output, { recursive: true });
for (const name of await readdir(folder)) {
  const match = name.match(
    /^(\d+)\s*[. -]+.*?((?:19|20)\d{2})\D*\.(?:jpe?g|png|webp)$/i,
  );
  if (!match) continue;
  const order = Number(match[1]);
  const year = Number(match[2]);
  const input = folder + "/" + name;
  const file = order + "-" + year + ".webp";
  const target = output + "/" + file;
  const cached = await stat(target).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (!cached || cached.mtimeMs < (await stat(input)).mtimeMs) {
    // The local archive contains scans larger than Sharp's default pixel limit.
    await sharp(input, { limitInputPixels: 400000000 })
      .autoOrient()
      .resize(2880, 2160, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(target);
  }
  photos.push({
    id: "gu-" + year,
    order,
    year,
    title: "Gumuk Pasir",
    source: name,
    image: "/aerial/" + file,
    published: true,
    note: "",
    points: [],
  });
}
photos.sort((a, b) => a.order - b.order);
if (
  !photos.length ||
  new Set(photos.map((photo) => photo.id)).size !== photos.length
)
  throw Error(
    "Periksa nomor dan tahun foto udara. Gunakan satu foto per tahun.",
  );
await writeFile(output + "/index.json", JSON.stringify(photos, null, 2));
