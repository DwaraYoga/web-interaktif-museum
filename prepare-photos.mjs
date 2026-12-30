import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import sharp from "sharp";

const folder = "foto udara gumuk pasir";
const output = "public/aerial";
const photos = [];
await mkdir(output, { recursive: true });
const sources = await readdir(folder).catch((error) => {
  if (error.code === "ENOENT") return [];
  throw error;
});
for (const name of sources) {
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
if (!photos.length) {
  const manifest = await readFile(output + "/index.json", "utf8").catch(
    (error) => {
      if (error.code === "ENOENT")
        throw Error(
          "Pulihkan public/aerial/ dari Git atau sediakan folder foto udara gumuk pasir/ sebelum build.",
        );
      throw error;
    },
  );
  const archive = JSON.parse(manifest);
  if (!Array.isArray(archive) || !archive.length)
    throw Error(
      "Daftar foto di public/aerial/index.json kosong atau tidak valid.",
    );
  for (const photo of archive) {
    const path = "public" + photo.image;
    const file = await stat(path);
    if (!file.isFile() || !file.size)
      throw Error("Periksa berkas foto " + path);
  }
  console.log(
    "Menggunakan " + archive.length + " foto WebP dari public/aerial/.",
  );
} else {
  photos.sort((a, b) => a.order - b.order);
  if (
    !photos.length ||
    new Set(photos.map((photo) => photo.id)).size !== photos.length
  )
    throw Error(
      "Periksa nomor dan tahun foto udara. Gunakan satu foto per tahun.",
    );
  await writeFile(output + "/index.json", JSON.stringify(photos, null, 2));
}
