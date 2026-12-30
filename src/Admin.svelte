<script>
  import { onMount } from "svelte";
  import Quiz from "./Quiz.svelte";
  import Maps from "./Maps.svelte";
  import { maxUploadBytes, maxUploadMB } from "./upload-limit.mjs";
  let token = "",
    key = "",
    draft,
    version,
    group = "quiz",
    index = 0,
    message = "",
    preview = false,
    busy = false;
  function fileSize(bytes) {
    const unit = bytes >= 1_000_000 ? "MB" : "KB";
    const size = bytes / (unit === "MB" ? 1_000_000 : 1000);
    return size.toLocaleString("id-ID", {maximumFractionDigits: 2}) + " " + unit;
  }
  const labels = {
    quiz: "Bank soal",
    refs: "Referensi simulasi",
    maps: "Slideshow peta",
  };
  $: rows = draft?.[group];
  $: item = rows?.[index];
  async function request(path, body) {
    const upload = body instanceof File;
    const response = await fetch("/api/" + path, {
      method: body ? "POST" : "GET",
      headers: {
        authorization: token,
        ...(body
          ? { "content-type": upload ? body.type : "application/json" }
          : {}),
      },
      body: upload ? body : JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) {
      if (response.status === 401) {
        token = "";
        sessionStorage.removeItem("staff");
      }
      throw Error(result.error || "Periksa data dan coba lagi.");
    }
    return result;
  }
  async function run(action) {
    busy = true;
    message = "";
    try {
      await action();
    } catch (error) {
      message = error.message;
    } finally {
      busy = false;
    }
  }
  async function load() {
    if (!token) {
      token = (await request("login", { key })).token;
      sessionStorage.setItem("staff", token);
      key = "";
    }
    const state = await request("staff/draft");
    draft = state.draft;
    version = state.version;
  }
  onMount(() => {
    token = sessionStorage.getItem("staff") || "";
    if (token) run(load);
  });
  function add() {
    const base = {
      id: crypto.getRandomValues(new Uint32Array(3)).join("-"),
      published: false,
      title: "",
      note: "",
      image: "",
    };
    const fields =
      group === "quiz"
        ? { choices: ["", "", ""], correct: 0 }
        : { year: new Date().getFullYear(), source: "", points: [] };
    draft[group] = [{ ...base, ...fields }, ...rows];
    index = 0;
  }
  function mark(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    item.points = [
      ...item.points,
      [
        ((event.clientX - rect.left) * 100) / rect.width,
        ((event.clientY - rect.top) * 100) / rect.height,
      ],
    ];
  }
  async function save(publish) {
    const result = await request("staff/draft", { version, draft, publish });
    version = result.version;
    message = publish ? "Perubahan terbit untuk sesi baru." : "Draf tersimpan.";
  }
  function previewData() {
    const copy = JSON.parse(JSON.stringify(draft));
    copy[group] =
      group === "maps" ? rows.filter((x) => x.published || x === item) : [item];
    return copy;
  }
</script>

{#if !token || !draft}
  <form class="panel" on:submit|preventDefault={() => run(load)}>
    <h2>Dashboard staf</h2>
    <label>Kunci staf<input required type="password" bind:value={key} /></label>
    <button disabled={busy}>Masuk</button>
  </form>
{:else if preview}
  <button on:click={() => (preview = false)}>Tutup pratinjau</button>
  {#if group === "quiz"}<Quiz data={previewData()} preview />{:else}<Maps
      data={previewData()}
      sim={group === "refs"}
    />{/if}
{:else}
  <fieldset disabled={busy}>
    <div class="controls">
      {#each Object.entries(labels) as [id, name]}
        <button
          class:light={id !== group}
          on:click={() => {
            group = id;
            index = 0;
            message = "";
          }}
        >
          {name}
        </button>
      {/each}
      <button
        class="light"
        on:click={() =>
          run(async () => {
            await request("staff/logout", {});
            sessionStorage.clear();
            token = "";
            draft = null;
            index = 0;
          })}
      >
        Keluar
      </button>
    </div>
    <div class="editor panel">
      <aside>
        <button on:click={add}>+ Tambah</button>
        {#each rows as row, i}
          <button
            class="light"
            class:chosen={index === i}
            on:click={() => {
              index = i;
              message = "";
            }}
          >
            {row.published ? "●" : "○"}
            {row.year || ""}
            {row.title || "Draf baru"}
          </button>
        {/each}
      </aside>
      {#if item}
        <div>
          {#if group === "quiz"}
            <label>
              Jumlah soal per sesi<input
                type="number"
                min="1"
                bind:value={draft.count}
              />
            </label>
          {:else}
            {#if group === "refs"}
              <label>
                Referensi aktif<select bind:value={draft.active}>
                  <option value="">
                    Otomatis · terbaru
                  </option>{#each rows.filter((x) => x.published) as ref}<option
                      value={ref.id}
                    >
                      {ref.year} · {ref.title}
                    </option>{/each}
                </select>
              </label>
            {/if}
            <label>Tahun<input type="number" bind:value={item.year} /></label>
          {/if}
          <label>
            {group === "quiz" ? "Pertanyaan" : "Nama area"}<input
              bind:value={item.title}
            />
          </label>
          {#if group === "quiz"}
            {#each item.choices as choice, i}
              <label>
                Pilihan {i + 1}<input bind:value={item.choices[i]} />
              </label>
            {/each}
            <label>
              Jawaban benar<select bind:value={item.correct}>
                {#each item.choices as choice, i}<option value={i}>
                    {i + 1}. {choice}
                  </option>{/each}
              </select>
            </label>
          {:else if group === "maps"}
            <label>Sumber<input bind:value={item.source} /></label>
          {/if}
          {#if group !== "refs"}<label>
              {group === "quiz" ? "Penjelasan" : "Keterangan"}<input
                bind:value={item.note}
              />
            </label>{/if}
          <label>
            Gambar (JPG, PNG atau WebP, maks. {maxUploadMB} MB)
            <small>Otomatis disimpan sebagai WebP hingga 2880 × 2160 piksel.</small>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              on:change={(e) => {
                const file = e.target.files[0];
                if (file?.size > maxUploadBytes) {
                  message = "Ukuran gambar melebihi " + maxUploadMB + " MB.";
                } else if (file)
                  run(async () => {
                    message = "Mengunggah dan mengonversi gambar ke WebP…";
                    const result = await request("staff/image", file);
                    item.image = result.image;
                    message = "Gambar tersimpan sebagai WebP. " + fileSize(file.size) + " → " + fileSize(result.bytes);
                    if (group !== "quiz") item.points = [];
                  });
                e.target.value = "";
              }}
            />
          </label>
          {#if item.image}
            {#if group === "refs"}
              <p>Klik citra untuk menandai sudut batas secara berurutan.</p>
              <button class="canvas" on:click={mark}>
                <img src={item.image} alt="Panduan" /><svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <polygon
                    points={item.points.join(" ")}
                    fill="none"
                    stroke="white"
                    stroke-width="1"
                  />
                </svg>
                {#each item.points as point}<i
                    style:left={point[0] + "%"}
                    style:top={point[1] + "%"}
                  ></i>{/each}
              </button>
              <button
                class="light"
                on:click={() => (item.points = item.points.slice(0, -1))}
              >
                Batalkan titik
              </button>
            {:else}
              <img width="145" src={item.image} alt="Gambar saat ini" />
              {#if group === "quiz"}<button
                  class="light"
                  on:click={() => (item.image = "")}
                >
                  Lepas gambar
                </button>{/if}
            {/if}
          {/if}
          <label>
            <input
              type="checkbox"
              bind:checked={item.published}
              on:change={() => (item.time = Date.now())}
            /> Sertakan dalam publikasi
          </label>
          <div class="controls">
            <button class="light" on:click={() => run(() => save(false))}>
              Simpan Draf
            </button>
            <button
              class="light"
              disabled={group !== "quiz" && !item.image}
              on:click={() => (preview = true)}
            >
              Pratinjau
            </button>
            <button on:click={() => run(() => save(true))}>
              Terbitkan Semua
            </button>
          </div>
        </div>
      {/if}
    </div>
  </fieldset>
{/if}
{#if message}<p role="status">{message}</p>{/if}
