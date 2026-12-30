<script>
  import Gallery from "./Gallery.svelte";
  import Undo2 from "@lucide/svelte/icons/undo-2";
  export let data, sim;
  const ref =
    data.refs.find((x) => x.id === data.active) ||
    [...data.refs].sort(
      (a, b) => b.year - a.year || (b.time || 0) - (a.time || 0),
    )[0];
  let points = [],
    color = "",
    done = false;
  const palette = [
    { name: "Pertanian", color: "#00894e" },
    { name: "Permukiman", color: "#1665de" },
    { name: "Zona lain", color: "#cf3825" },
  ];
  let areas = [];
  function saveArea(finish) {
    if (!valid || !color) return;
    areas = [...areas, { points, color }];
    points = [];
    color = "";
    done = finish;
  }
  function undo() {
    if (points.length) {
      points = points.slice(0, -1);
      color = "";
    } else if (areas.length) {
      const last = areas[areas.length - 1];
      areas = areas.slice(0, -1);
      points = last.points;
      color = last.color;
    }
  }
  const map = ref;
  $: valid =
    points.length >= 3 &&
    Math.abs(
      points.reduce((area, [x, y], i) => {
        const next = points[(i + 1) % points.length];
        return area + x * next[1] - y * next[0];
      }, 0),
    ) > 1;
  function mark(e) {
    if (!sim || done) return;
    const box = e.currentTarget.getBoundingClientRect();
    points = [
      ...points,
      [
        ((e.clientX - box.left) * 100) / box.width,
        ((e.clientY - box.top) * 100) / box.height,
      ],
    ];
    color = "";
  }
</script>

{#if !sim}<Gallery photos={data.maps} />{:else if map}
  <section class="map">
    <h2>{done ? "Petamu sudah jadi!" : "Simulasi Pembuatan Peta"}</h2>
    {#if sim}
      <p aria-live="polite">
        {#if done}
          Menggambar batas pada citra menjadi bentuk digital disebut digitasi.
        {:else if areas.length}
          <b>Area {areas.length + 1}</b> · Ketuk minimal tiga titik, lalu pilih jenis wilayah.
        {:else}
          Ikuti garis putus-putus dengan minimal tiga titik, lalu pilih jenis wilayah.
        {/if}
      </p>
    {/if}
    <button
      class="canvas"
      aria-label="Area peta"
      disabled={!sim || done}
      on:click={mark}
    >
      <img src={map.image} alt={map.title} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {#if !done && !areas.length && map.points.length}
          <polygon
            points={map.points.join(" ")}
            stroke="#252735"
            stroke-width="4"
            vector-effect="non-scaling-stroke"
            stroke-dasharray="10 7"
            fill="none"
          />
        {/if}
        {#each areas as area}
          <polygon
            points={area.points.join(" ")}
            fill={area.color}
            fill-opacity=".63"
            stroke={area.color}
            stroke-width="4"
            vector-effect="non-scaling-stroke"
          />
        {/each}
        {#if sim && points.length}<polygon
            points={points.join(" ")}
            fill={color || "none"}
            fill-opacity=".63"
            stroke={color || "#fff"}
            stroke-width="4"
            vector-effect="non-scaling-stroke"
          />{/if}
      </svg>
      {#each areas as area, i}
        <span
          class="area-number"
          style:left={area.points[0][0] + "%"}
          style:top={area.points[0][1] + "%"}
          style:background={area.color}
        >{i + 1}</span>
      {/each}
      {#if !done}{#each points as point}<i
            style:left={point[0] + "%"}
            style:top={point[1] + "%"}
          ></i>{/each}{/if}
    </button>
    <div class="controls">
      {#if done}
        <b>Legenda</b>
        {#each palette as category}
          {#if areas.some((area) => area.color === category.color)}
            <span class="legend-item">
              <span class="dot" style:background={category.color}></span>
              {category.name}
            </span>
          {/if}
        {/each}
        <button
          class="light"
          on:click={() => {
            areas = [];
            done = false;
          }}
        >
          Ulangi
        </button>
      {:else}
        <button
          class="light"
          disabled={!points.length && !areas.length}
          on:click={undo}
        >
          <Undo2 />
          {points.length || !areas.length ? "Hapus titik" : "Kembali"}
        </button>
        {#each palette as category}
          <button
            class="light category"
            class:chosen={color === category.color}
            disabled={!valid}
            aria-pressed={color === category.color}
            on:click={() => (color = category.color)}
          >
            <span class="dot" style:background={category.color}></span>{category.name}
          </button>
        {/each}
        <button
          class="light"
          disabled={!valid || !color}
          on:click={() => saveArea(false)}
        >
          + Tambah Area
        </button>
        <button disabled={!valid || !color} on:click={() => saveArea(true)}>
          Selesai
        </button>
      {/if}
    </div>
  </section>
{:else}<p>Belum ada peta aktif.</p>{/if}

<style>
  .map .controls button.category {
    padding-inline: .65em;
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
  }
  .area-number {
    display: grid;
    place-items: center;
    min-width: 1.6em;
    height: 1.6em;
    padding-inline: .25em;
    color: white;
    border: 2px solid white;
    border-radius: 1em;
  }
  .canvas .area-number {
    position: absolute;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
</style>

