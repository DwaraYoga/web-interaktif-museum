<script>
  import { onDestroy, tick } from "svelte";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import ChevronLeft from "@lucide/svelte/icons/chevron-left";
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import Pause from "@lucide/svelte/icons/pause";
  import Play from "@lucide/svelte/icons/play";
  import Maximize from "@lucide/svelte/icons/maximize";
  import Minimize from "@lucide/svelte/icons/minimize";
  export let photos;
  const slides = [...photos].sort(
    (a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.year - b.year,
  );
  let index = 0,
    paused = false,
    full = false,
    failed = false,
    ready = false;
  let timer, timeline;
  $: current = slides[index];
  function schedule() {
    clearTimeout(timer);
    if (ready && !paused && slides.length > 1)
      timer = setTimeout(() => select(index + 1), 8000);
  }
  function loaded(error) {
    failed = error;
    ready = true;
    schedule();
  }
  async function select(target) {
    clearTimeout(timer);
    const next = (target + slides.length) % slides.length;
    if (next !== index) {
      ready = failed = false;
      index = next;
      await tick();
      timeline?.children[index]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    } else schedule();
  }
  onDestroy(() => clearTimeout(timer));
</script>

<svelte:document
  on:fullscreenchange={() => (full = !!document.fullscreenElement)}
/>
{#if current}
  <section class="archive" aria-label="Foto udara Gumuk Pasir">
    <nav>
      <a href="/"><ArrowLeft /> Kembali ke Menu</a>
      <div class="title">Gumuk Pasir <span> / </span> Foto udara</div>
      <button
        aria-label={full ? "Keluar layar penuh" : "Layar penuh"}
        on:click={() =>
          full
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen()}
      >
        {#if full}<Minimize />{:else}<Maximize />{/if}
      </button>
    </nav>
    <div class="stage">
      {#key current.id}
        <img
          src={current.image}
          alt={current.title + " tahun " + current.year}
          on:load={() => loaded(false)}
          on:error={() => loaded(true)}
        />
      {/key}
      {#if failed}<span class="error">
          Foto tahun {current.year} gagal dimuat.
        </span>{/if}
      {#if current.note}<div class="note">{current.note}</div>{/if}
    </div>
    <div class="dock">
      <div class="year">{current.year}</div>
      <div class="timeline" bind:this={timeline}>
        {#each slides as slide, i}
          <button
            aria-current={i === index ? "true" : undefined}
            on:click={() => select(i)}
          >
            {slide.year}
          </button>
        {/each}
      </div>
      <div class="playback">
        <button aria-label="Sebelumnya" on:click={() => select(index - 1)}>
          <ChevronLeft />
        </button>
        <button
          class="pause"
          aria-label={paused ? "Putar" : "Jeda"}
          on:click={() => {
            paused = !paused;
            schedule();
          }}
        >
          {#if paused}<Play />{:else}<Pause />{/if}
        </button>
        <button aria-label="Berikutnya" on:click={() => select(index + 1)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  </section>
{:else}
  <p>Belum ada foto. <a href="/">Kembali ke menu</a></p>
{/if}

<style>
  .archive {
    --accent: #f3c583;
    background: #10191e;
    color: #f3f4f2;
    font:
      500 clamp(16px, 1.28vw, 42px)/1.25 Arial,
      sans-serif;
    display: grid;
    height: 100svh;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  nav,
  .dock,
  .playback,
  a {
    display: flex;
    align-items: center;
  }
  nav,
  .dock {
    padding: 1.5vh 3vw;
    justify-content: space-between;
  }
  nav {
    position: relative;
    border-bottom: 1px solid #ffffff24;
  }
  .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 1.1em;
    white-space: nowrap;
  }
  .title span {
    color: var(--accent);
    margin: 0 0.6em;
  }
  button,
  a {
    min-width: 48px;
    min-height: 48px;
    gap: 0.65em;
    color: inherit;
    padding: 0;
    font: inherit;
    background: transparent;
    border: 0;
    border-radius: 6px;
  }
  .archive :global(svg) {
    width: 1.45em;
    height: 1.45em;
  }
  button:enabled:hover,
  a:hover {
    box-shadow: none;
    color: var(--accent);
  }
  .stage {
    position: relative;
    min-height: 0;
    background: #080f13;
  }
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .note,
  .error {
    position: absolute;
    bottom: 3%;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.55em 1em;
    background: #081117db;
  }
  .dock {
    gap: 2.6vw;
    border-top: 1px solid #ffffff24;
    padding-block: 2.3vh;
  }
  .year {
    font-size: 3em;
    letter-spacing: -0.055em;
    font-weight: 600;
    color: var(--accent);
  }
  .timeline {
    flex: 1;
    display: flex;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  .timeline button {
    flex: 1;
    min-width: 3.45em;
    position: relative;
    padding-top: 1.5em;
    min-height: 3.4em;
    color: #c4ccce;
    font-variant-numeric: tabular-nums;
  }
  .timeline button::before,
  .timeline button::after {
    content: "";
    position: absolute;
    top: 24%;
    background: #516065;
  }
  .timeline button::before {
    height: 2px;
    width: 100%;
    left: 0;
  }
  .timeline button:first-child::before {
    left: 50%;
    width: 50%;
  }
  .timeline button:last-child::before {
    width: 50%;
  }
  .timeline button::after {
    width: 0.55em;
    height: 0.55em;
    border-radius: 50%;
    left: 50%;
    transform: translate(-50%, calc(-50% + 1px));
    background: #a3b3b9;
  }
  .timeline button[aria-current] {
    color: var(--accent);
    font-weight: bold;
  }
  .timeline button[aria-current]::after {
    background: var(--accent);
    box-shadow: 0 0 0 0.3em #f3c58338;
  }
  .playback {
    gap: 0.5em;
  }
  .playback button,
  nav button {
    width: 2.9em;
    height: 2.9em;
    border: 1px solid #ffffff40;
    border-radius: 50%;
  }
  .playback .pause,
  .playback .pause:enabled:hover {
    background: var(--accent);
    color: #10191e;
  }
  @media (max-width: 960px) {
    .dock {
      flex-wrap: wrap;
      gap: 4px;
      padding-block: 1vh;
    }
    .timeline {
      flex-basis: 100%;
      order: 3;
    }
    .year {
      font-size: 2.2em;
    }
    .title {
      position: static;
      transform: none;
      font-size: 0.9em;
    }
  }
  @media (max-width: 530px) {
    .title {
      display: none;
    }
  }
</style>
