<script>
  export let data;
  export let preview = false;
  let session = [],
    index = 0,
    score = 0,
    answer = -1;
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  function start() {
    const previous = preview
      ? []
      : JSON.parse(localStorage.getItem("previous") || "[]");
    const fresh = shuffle(data.quiz.filter((q) => !previous.includes(q.id)));
    const used = shuffle(data.quiz.filter((q) => previous.includes(q.id)));
    session = [...fresh, ...used]
      .slice(0, data.count)
      .map((q) => ({ ...q, order: shuffle(q.choices.map((_, i) => i)) }));
    if (!preview)
      localStorage.setItem(
        "previous",
        JSON.stringify(session.map((q) => q.id)),
      );
    index = score = 0;
    answer = -1;
  }
  $: q = session[index];
</script>

<section class="panel quiz">
  {#if !session.length}
    <div class="art thumb"></div>
    <h1>Kuis Gumuk Pasir</h1>
    <p>Ketuk satu jawaban untuk setiap pertanyaan.</p>
    <button disabled={!data.quiz.length} on:click={start}>Mulai Kuis</button>
  {:else if q}
    <strong>Soal {index + 1} dari {session.length}</strong>
    <h2>{q.title}</h2>
    {#if q.image}<img src={q.image} alt="Ilustrasi soal" />{/if}
    <div class="choices">
      {#each q.order as n}
        <button
          class="light"
          class:chosen={answer === n}
          class:right={answer >= 0 && n === q.correct}
          disabled={answer >= 0}
          on:click={() => {
            answer = n;
            if (n === q.correct) score++;
          }}
        >
          {q.choices[n]}
        </button>
      {/each}
    </div>
    {#if answer >= 0}
      <p role="status">
        <b>
          {answer === q.correct
            ? "✓ Benar!"
            : "Jawaban yang tepat adalah " + q.choices[q.correct] + "."}
        </b>
        {q.note}
      </p>
      <button
        on:click={() => {
          index++;
          answer = -1;
        }}
      >
        {index === session.length - 1 ? "Lihat Hasil" : "Soal Berikutnya"}
      </button>
    {/if}
  {:else}
    <h1>Hasil kuis</h1>
    <p>Kamu menjawab {score} dari {session.length} soal dengan benar.</p>
    <button on:click={start}>Main Lagi</button>
  {/if}
</section>
