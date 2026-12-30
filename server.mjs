import Fastify from "fastify";
import serve from "@fastify/static";
import sharp from "sharp";
import { writeFile, rename, rm } from "node:fs/promises";
import {
  readFileSync,
  writeFileSync,
  renameSync,
  mkdirSync,
  existsSync,
} from "node:fs";
import { resolve } from "node:path";
import { randomBytes, randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { seed } from "./seed.mjs";
import { maxUploadBytes } from "./src/upload-limit.mjs";
process.chdir(import.meta.dirname);
if (!existsSync("dist/index.html") || !existsSync("dist/aerial/index.json")) {
  throw Error(
    "Hasil build belum lengkap. Jalankan npm run build di " +
      process.cwd() +
      " sebelum memulai server.",
  );
}
const app = Fastify({ bodyLimit: 1024 * 1024 });
mkdirSync("data/uploads", { recursive: true });
const keyPath = "data/admin.key";
if (!existsSync(keyPath))
  writeFileSync(keyPath, randomBytes(18).toString("base64url"), {
    mode: 0o600,
  });
const key = readFileSync(keyPath, "utf8").trim();
const sessions = new Map();
const file = "data/content.json";
let state = existsSync(file)
  ? JSON.parse(readFileSync(file, "utf8"))
  : { version: 0, draft: seed, live: seed };
function save(next) {
  writeFileSync(file + ".tmp", JSON.stringify(next));
  renameSync(file + ".tmp", file);
  state = next;
}
const archive = JSON.parse(readFileSync("dist/aerial/index.json", "utf8"));
function syncPhotos(content) {
  const existing = isDeepStrictEqual(content.maps, seed.maps)
    ? []
    : content.maps;
  const maps = archive.map((photo) => {
    const saved = existing.find((row) => row.id === photo.id);
    if (!saved) return photo;
    // Preserve staff edits and any image explicitly replaced via the dashboard.
    const image = saved.image.startsWith("/media/") ? saved.image : photo.image;
    return { ...saved, order: photo.order, image };
  });
  maps.push(...existing.filter((row) => !row.id.startsWith("gu-")));
  return { ...content, maps };
}
const draft = syncPhotos(state.draft);
const live = syncPhotos(state.live);
if (
  !existsSync(file) ||
  !isDeepStrictEqual(draft, state.draft) ||
  !isDeepStrictEqual(live, state.live)
)
  save({ version: state.version + 1, draft, live });
await app.register(serve, { root: resolve("dist") });
await app.register(serve, {
  root: resolve("data/uploads"),
  prefix: "/media/",
  decorateReply: false,
});
app.get("/api/live", (_, reply) => {
  const data = structuredClone(state.live);
  for (const group of ["quiz", "maps", "refs"])
    data[group] = data[group].filter((x) => x.published);
  return reply.header("Cache-Control", "no-store").send(data);
});
app.post("/api/login", { bodyLimit: 512 }, (req, reply) => {
  if (!key || req.body?.key !== key)
    return reply.code(401).send({ error: "Kunci staf salah." });
  const token = randomUUID();
  for (const [id, end] of sessions) if (end < Date.now()) sessions.delete(id);
  sessions.set(token, Date.now() + 8 * 3600000);
  return { token };
});
app.register(
  async (admin) => {
    admin.addHook("onRequest", async (req, reply) => {
      reply.header("Cache-Control", "no-store");
      if (!(sessions.get(req.headers.authorization) > Date.now()))
        return reply.code(401).send({ error: "Silakan masuk kembali." });
    });
    admin.get("/draft", () => ({ version: state.version, draft: state.draft }));
    admin.post("/logout", (req) => ({
      ok: sessions.delete(req.headers.authorization),
    }));
    admin.post("/draft", (req, reply) => {
      const { version, draft, publish } = req.body;
      if (version !== state.version)
        return reply.code(409).send({
          error: "Ada perubahan dari staf lain. Muat ulang sebelum menyunting.",
        });
      const invalid = (error) => reply.code(400).send({ error });
      if (!Number.isInteger(draft.count) || draft.count < 1)
        return invalid("Periksa jumlah soal.");
      for (const group of ["quiz", "maps", "refs"]) {
        const rows = draft[group].filter((x) => x.published);
        if (publish && !rows.length)
          return invalid("Setiap menu perlu minimal satu materi aktif.");
        for (const x of rows) {
          if (!publish) continue;
          if (!x.title.trim())
            return invalid("Lengkapi semua judul atau pertanyaan aktif.");
          if (group === "quiz") {
            if (
              !x.choices.every((a) => a.trim()) ||
              !x.choices[x.correct] ||
              !x.note.trim()
            )
              return invalid("Lengkapi pilihan, kunci, dan penjelasan soal.");
          } else if (
            !x.image ||
            !x.year ||
            (group === "maps" && !x.source.trim()) ||
            (group === "refs" && x.points.length < 3)
          )
            return invalid(
              "Lengkapi gambar, tahun, sumber peta atau panduan simulasi.",
            );
        }
      }
      if (
        publish &&
        draft.active &&
        !draft.refs.some((x) => x.published && x.id === draft.active)
      )
        return invalid("Pilih referensi aktif atau mode otomatis.");
      save({ version: version + 1, draft, live: publish ? draft : state.live });
      return { version: state.version };
    });
    admin.addContentTypeParser(
      ["image/jpeg", "image/png", "image/webp"],
      { parseAs: "buffer", bodyLimit: maxUploadBytes },
      (_, body, done) => done(null, body),
    );
    admin.post("/image", { bodyLimit: maxUploadBytes }, async (req, reply) => {
      if (!Buffer.isBuffer(req.body) || !req.body.length)
        return reply.code(400).send({ error: "Format gambar tidak didukung." });
      let webp;
      try {
        const input = sharp(req.body, { limitInputPixels: 400_000_000 });
        const metadata = await input.metadata();
        if (!["jpeg", "png", "webp"].includes(metadata.format))
          return reply
            .code(400)
            .send({ error: "Pilih gambar JPG, PNG atau WebP." });
        if (metadata.pages > 1)
          return reply
            .code(400)
            .send({ error: "Pilih gambar diam untuk ditampilkan." });
        webp = await input
          .autoOrient()
          .resize(2880, 2160, { fit: "inside", withoutEnlargement: true })
          .webp({ quality: 88 })
          .toBuffer();
        // Keep a smaller WebP when no resize or rotation is needed.
        if (
          metadata.format === "webp" &&
          metadata.width <= 2880 &&
          metadata.height <= 2160 &&
          (!metadata.orientation || metadata.orientation === 1) &&
          req.body.length <= webp.length
        )
          webp = req.body;
      } catch {
        return reply.code(400).send({
          error: "Gambar gagal dibaca. Periksa berkas dan resolusinya.",
        });
      }
      const name = randomUUID() + ".webp";
      const temporary = "data/" + name + ".tmp";
      try {
        await writeFile(temporary, webp);
        await rename(temporary, "data/uploads/" + name);
      } catch {
        await rm(temporary, { force: true });
        return reply
          .code(500)
          .send({ error: "Gambar gagal disimpan di server." });
      }
      return { image: "/media/" + name, bytes: webp.length };
    });
  },
  { prefix: "/api/staff" },
);
const url = await app.listen({
  port: Number(process.env.PORT || 8001),
  host: process.env.HOST || "127.0.0.1",
});
console.log(url, "Kunci staf ada di data/admin.key");
