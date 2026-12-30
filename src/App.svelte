<script>
  import { onMount } from "svelte";
  import Mountain from "@lucide/svelte/icons/mountain";
  import Maximize from "@lucide/svelte/icons/maximize";
  import Minimize from "@lucide/svelte/icons/minimize";
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import House from "@lucide/svelte/icons/house";
  import Quiz from "./Quiz.svelte";
  import Maps from "./Maps.svelte";
  import Admin from "./Admin.svelte";
  // svelte-ignore legacy_mode_deprecated
  export let page;
  const gallery = page === "peta-gumuk-pasir";
  const menus = [
    ["kuis", "Kuis", "Uji pengetahuanmu tentang gumuk pasir."],
    [
      "simulasi-pembuatan-peta",
      "Simulasi Pembuatan Peta",
      "Gambar batas dan warnai petamu sendiri.",
    ],
    [
      "peta-gumuk-pasir",
      "Peta Gumuk Pasir",
      "Lihat perubahan gumuk pasir dari tahun ke tahun.",
    ],
  ];
  let data,
    failed = false,
    full = false;
  onMount(async () => {
    if (page && page !== "admin") {
      try {
        data = await (await fetch("/api/live")).json();
      } catch {
        failed = true;
      }
    }
  });
</script>

<!-- svelte-ignore event_directive_deprecated -->
<svelte:document
  on:fullscreenchange={() => (full = !!document.fullscreenElement)}
/>
{#if !gallery}
<header>
  <a class="brand" href="/">
    <span><Mountain size={32} /></span>Museum Gumuk Pasir
  </a>
  <div class="tools">
    {#if page}<a class="button light" href="/">
        <House /> Kembali ke Menu
      </a>{/if}
    <!-- svelte-ignore event_directive_deprecated -->
    <button
      class="light circle"
      aria-label="Layar penuh"
      on:click={() =>
        full
          ? document.exitFullscreen()
          : document.documentElement.requestFullscreen()}
    >
      {#if full}<Minimize />{:else}<Maximize />{/if}
    </button>
  </div>
</header>
{/if}
<!-- svelte-ignore class_directive_deprecated -->
<main class:home={!page} class:visitor={page !== "admin" && !gallery} class:gallery>
  {#if !page}
    <h1>Yuk, jelajahi <em>gumuk pasir!</em></h1>
    <p>Pilih kegiatan untuk memulai petualanganmu.</p>
    <section class="cards">
      {#each menus as menu, i}
        <a class="card" href={"/" + menu[0] + "/"}>
          <div
            class="art"
            style:background-position={i * 50 + "% center"}
          ></div>
          <div class="caption">
            <div>
              <h2>{menu[1]}</h2>
              <p>{menu[2]}</p>
            </div>
            <span><ArrowRight size={24} /></span>
          </div>
        </a>
      {/each}
    </section>
  {:else if page === "admin"}<Admin />
  {:else if failed}<p>
      Konten belum dapat dimuat. <a href="/">Kembali ke menu</a>
    </p>
  {:else if !data}<p>Memuat…</p>
  {:else if page === "kuis"}<Quiz {data} />
  {:else}<Maps {data} sim={page === "simulasi-pembuatan-peta"} />{/if}
</main>
{#if !gallery}<footer>Data simulasi</footer>{/if}
<style>
  main.gallery { width:100%; background:#0c1419; color:white; min-height:100svh; }
</style>
