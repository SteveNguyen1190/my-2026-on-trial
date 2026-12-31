{
  const $ = s => document.querySelector(s);
  const KEY = "trial-2026-votes";
  const cases = window.CASES, total = cases.length;
  const audio = window.AUDIO || [];
  const word = v => (v ? "TRUE" : "FALSE");
  const cls = v => (v ? "t" : "f");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Votes: { "01": true, ... }. Storage can be blocked, so the page must work without it.
  let votes = {};
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    for (const c of cases) if (typeof saved[c.id] === "boolean") votes[c.id] = saved[c.id];
  } catch { votes = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(votes)); } catch { /* private mode */ } };

  const voted = c => c.id in votes;
  const firstOpen = () => cases.findIndex(c => !voted(c));
  let at = firstOpen() < 0 ? total : firstOpen(); // index of the open case; `total` means the verdict sheet
  let playing = null;

  function tabs() {
    $("#tabs").innerHTML = cases.map((c, i) =>
      `<button type="button" data-go="${i}" class="${voted(c) ? "done " + c.verdict : ""}" aria-current="${i === at}" aria-label="Case ${i + 1}: ${voted(c) ? "judged" : "sealed"}">${i + 1}</button>`
    ).join("") + `<button type="button" data-go="${total}" aria-current="${at === total}" aria-label="Verdict sheet">All</button>`;
  }

  function bars(c) {
    if (c.figure) return `<p class="figure"><b>${esc(c.figure)}</b>${esc(c.figureLabel)}</p>`;
    if (!c.bars.length) return "";
    const max = Math.max(...c.bars.map(b => b.value));
    return `<div class="bars">${c.bars.map(b =>
      `<div class="bar"><span>${esc(b.label)}</span><i style="--w:${(b.value / max).toFixed(4)}"><b>${esc(b.text)}</b></i></div>`).join("")}</div>`;
  }

  function caseSheet(c, fresh) {
    const head = `<div class="meta"><span>Case ${Number(c.id)} of ${total}</span><span>Closed ${esc(c.date)}, 2026</span></div>`;
    if (!voted(c)) {
      return `<div class="sheet">${head}
        <p class="claim">${esc(c.claim)}</p>
        <div class="vote"><button type="button" class="t" data-vote="1">True</button><button type="button" class="f" data-vote="0">False</button></div>
        <div class="sealed">Evidence sealed until you vote</div></div>`;
    }
    const right = votes[c.id] === c.verdict;
    const next = firstOpen();
    return `<div class="sheet judged${fresh ? " new" : ""}">${head}
      <div class="stamp ${cls(c.verdict)}">${word(c.verdict)}</div>
      <p class="claim">${esc(c.claim)}</p>
      <p class="you">You said ${word(votes[c.id]).toLowerCase()}. ${right ? "The evidence agrees with you." : "The evidence disagrees."}</p>
      <p class="evidence">${esc(c.evidence)}</p>
      ${bars(c)}
      <p class="changed"><b>What I do differently</b>${esc(c.changed)}</p>
      <div class="row">
        <button type="button" class="main" data-go="${next < 0 ? total : next}">${next < 0 ? "See the verdict sheet" : "Next case"}</button>
        ${audio.includes(c.id) ? `<button type="button" class="plain" data-play="${c.id}">Play the statement</button>` : ""}
      </div></div>`;
  }

  function verdictSheet() {
    const done = cases.filter(voted), right = done.filter(c => votes[c.id] === c.verdict).length;
    const left = total - done.length;
    return `<div class="sheet"><div class="meta"><span>Verdict sheet</span><span>2026</span></div>
      <p class="score">${done.length ? `You sided with the evidence ${right} out of ${done.length} ${done.length === 1 ? "time" : "times"}.` : "No votes yet."}</p>
      <p>${left ? `${left} ${left === 1 ? "case is" : "cases are"} still sealed.` : right === total ? "All nine. I could have used you in December." : "I got there too. It just took me until the end of December."}</p>
      <ul class="list">${cases.map(c => `<li><span style="color:inherit;font-size:inherit">${esc(c.title)}</span>${voted(c)
        ? `<b class="${cls(c.verdict)}">${word(c.verdict)}</b><span>you said ${word(votes[c.id]).toLowerCase()}</span>`
        : `<b>Sealed</b><span></span>`}</li>`).join("")}</ul>
      <div class="row">
        ${left ? `<button type="button" class="main" data-go="${firstOpen()}">${done.length ? "Back to the cases" : "Open the first case"}</button><button type="button" class="plain" id="unseal">Unseal everything</button>` : `<button type="button" class="main" id="copy">Copy my result</button>`}
        ${done.length ? `<button type="button" class="plain" id="reset">Start over</button>` : ""}
      </div></div>`;
  }

  // "Unseal everything" is for readers who'd rather browse the archive than play.
  function openArchive() {
    return `<div class="sheet"><div class="meta"><span>Full archive</span><span>2026</span></div>${cases.map(c =>
      `<section><p class="claim" style="margin-bottom:8px;font-size:22px">${esc(c.claim)}</p><p class="you" style="color:var(--${c.verdict ? "yes" : "no"})">${word(c.verdict)}, ${esc(c.date)}</p><p class="evidence">${esc(c.evidence)}</p>${bars(c)}</section>`).join("")}
      <div class="row"><button type="button" class="main" data-go="${total}">Back to the verdict sheet</button></div></div>`;
  }

  function render(fresh) {
    if (playing) { playing.pause(); playing = null; }
    tabs();
    $("#folder").innerHTML = at === total ? verdictSheet() : caseSheet(cases[at], fresh);
    const n = cases.filter(voted).length;
    $("#tally").textContent = n === total ? "All nine cases judged." : `${n} of ${total} judged. Your votes stay in this browser.`;
  }

  function go(i) { at = i; render(false); $("#folder").focus({ preventScroll: true }); $("#desk").scrollIntoView({ block: "start" }); }

  document.addEventListener("click", async e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.go !== undefined) return go(Number(b.dataset.go));
    if (b.dataset.vote !== undefined) {
      votes[cases[at].id] = b.dataset.vote === "1"; save(); render(true);
      return $("#folder").focus({ preventScroll: true });
    }
    if (b.dataset.play) {
      if (playing) { playing.pause(); playing = null; b.textContent = "Play the statement"; return; }
      playing = new Audio(`audio/${b.dataset.play}.mp3`);
      playing.onended = () => { playing = null; b.textContent = "Play the statement"; };
      b.textContent = "Stop";
      return playing.play().catch(() => { playing = null; b.textContent = "Audio didn't load"; });
    }
    if (b.id === "reset") { votes = {}; save(); return go(0); }
    if (b.id === "unseal") { $("#folder").innerHTML = openArchive(); return $("#desk").scrollIntoView({ block: "start" }); }
    if (b.id === "copy") {
      const right = cases.filter(c => votes[c.id] === c.verdict).length;
      const text = `I sided with the evidence ${right}/${total} times on "My 2026 on trial". ${location.href.split("#")[0]}`;
      try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch { b.textContent = "Copy blocked by the browser"; }
    }
  });

  // Paper trail: December 7 to 31, bars to scale, a dot under each day a case closed.
  const closed = new Set(cases.map(c => Number(c.date.split(" ")[1])));
  const peak = Math.max(...Object.values(window.COMMITS));
  $("#days").innerHTML = Array.from({ length: 25 }, (_, i) => i + 7).map(d => {
    const n = window.COMMITS[d] || 0;
    return `<div class="${[7, 10, 19, 24, 31].includes(d) ? "k" : ""}"><u style="--h:${(n / peak * 0.86).toFixed(3)}">${n === peak ? `<span>${n}</span>` : ""}</u>${d}${closed.has(d) ? "<s></s>" : ""}</div>`;
  }).join("");

  $("#pending").innerHTML = window.OPEN_CASES.map(c => `<li><span>Case ${c.id}, due ${esc(c.due)}</span>${esc(c.claim)}</li>`).join("");
  render(false);
}
