"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const keys = ["start", ...CHAPTERS.map(l => l.id), "playbooks", "hosts", "blueprint", "library"];
const info = {start:"Field guide", playbooks:"Evidence & playbooks", hosts:"Host compatibility", blueprint:"Build my plan", library:"Research library"};
const saved = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem("prath-guide:" + key)) ?? fallback; } catch { return fallback; }
};
const save = (key, value) => { try { localStorage.setItem("prath-guide:" + key, JSON.stringify(value)); } catch {} };
const completed = new Set(saved("tutorial-completed", []).filter(id => LESSONS.some(l => l.id === id)));
let page = "start";
const heading = (label, title, description) => `<header class="page-head"><p class="eyebrow">${esc(label)}</p><h1>${esc(title)}</h1><p class="lede">${esc(description)}</p></header>`;
const action = (href, label, style = "") => `<a class="button ${style}" href="#${href}">${esc(label)}</a>`;
const links = list => `<div class="sources">${list.map(([title, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`).join("")}</div>`;
const tabs = (labels, selected, label) => `<div class="tabs" role="group" aria-label="${esc(label)}">${labels.map((v, i) => `<button class="chip" data-choice="${i}" aria-pressed="${i === selected}" type="button">${esc(v)}</button>`).join("")}</div>`;
const flow = (steps, active) => `<div class="flow" aria-label="Workflow">${steps.map((step, i) => `${i ? '<span class="flow-dot" aria-hidden="true">·</span>' : ""}<span class="node ${i === active ? "active" : ""}">${esc(step)}</span>`).join("")}</div>`;
const code = s => `<pre><code>${esc(s)}</code></pre>`;
const bar = (name, display, percent, emphasis = false) => `<div><div class="bar-head"><span>${esc(name)}</span><span>${esc(display)}</span></div><div class="bar-track" aria-hidden="true"><div class="bar-fill ${emphasis ? "emph" : ""}" style="width:${percent}%"></div></div></div>`;

function navLink(id, label, mark) {
  return `<a class="nav-link" href="#${id}" ${page === id ? 'aria-current="page"' : ""}><span class="nav-ind ${completed.has(id) ? "done" : ""}" aria-hidden="true">${completed.has(id) ? "✓" : mark}</span>${esc(label)}</a>`;
}
function nav() {
  $("#progress").value = completed.size;
  $("#progress-label").textContent = `${completed.size} / ${LESSONS.length}`;
  $("#nav").innerHTML = navLink("start","Overview","⌂") + '<div class="nav-group">Tutorial chapters</div>' + CHAPTERS.map((l,i) => navLink(l.id,l.title,String(i+1).padStart(2,"0"))).join("") + '<div class="nav-group">Reference and planning</div>' + [navLink("playbooks","Evidence & playbooks","≡"),navLink("hosts","Host compatibility","⇄"),navLink("blueprint","Build my plan","▤"),navLink("library","Research library","?")].join("");
}
function menu(open) {
  $(".sidebar").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", String(open));
}
$("#menu").addEventListener("click", () => menu(!$(".sidebar").classList.contains("open")));
$(".sidebar").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $(".sidebar").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});
$(".skip").addEventListener("click", e => {
  e.preventDefault();
  $("#main").focus();
});

function commandBlock(command, label = "Run in your terminal") {
  return `<div class="command-block"><div class="command-bar"><span>${esc(label)}</span><button class="command-copy" type="button" data-copy-command>Copy</button></div><pre><code>${esc(command)}</code></pre><p class="command-status" role="status" hidden></p></div>`;
}

function home() {
  const next = CHAPTERS.find(chapter => !completed.has(chapter.id));
  return `<section class="hero tutorial-hero">
    <div><p class="eyebrow">A hands-on prath-stack tutorial</p><h1>Why did the <em>install break?</em></h1>
    <p>The tests passed. Then a user installed prath-stack and got “Missing bundled skill.” Follow one bug from the source folder to the installed command.</p>
    <div class="actions"><a class="button primary" href="#setup">Set up the lab</a>${completed.size ? action(next?.id ?? "blueprint", "Resume tutorial","ghost") : ""}</div></div>
    <div class="terminal package-visual" aria-label="Explore how files move from source to install">
      <div class="terminal-head"><span>From source to install</span></div>
      <div id="package-stops">${PACKAGE_STOPS.map(([title,path,status],i)=>`<button class="package-stop" data-choice="${i}" aria-pressed="${i===0}" type="button"><span><b>${esc(title)}</b><small>${esc(path)}</small></span><em>${esc(status)}</em></button>`).join("")}</div>
      <div id="package-note" class="term-caption" aria-live="polite"></div>
    </div>
  </section>
  <div class="reading-column">
    <section class="section setup-section" id="setup" tabindex="-1">
      <header class="section-head"><h2>Set up your copy</h2><p>Start in the prath-stack repo root with Node.js 22+, npm, and access to the npm registry. You’ll work inside <code>.agent-infra-lab/</code>, a Git-ignored folder in this repo. The setup seeds the bug in a copy of the CLI.</p></header>
      ${commandBlock(SETUP,"Run from the prath-stack repo root")}
      <p class="subtle">Keep the terminal in <code>.agent-infra-lab/project</code> for the whole tutorial. The setup stops if a lab already exists.</p>
      <details class="details"><summary>Start again or troubleshoot setup</summary><p>To move an existing lab to a Git-ignored backup, run this from the repo root, then copy the setup commands above again.</p>${commandBlock("node sites/agent-infra-guide/lab.mjs reset","Run from the prath-stack repo root")}<p>If install fails, check that you’re in the copied project and that npm can reach its registry. Re-run the <code>npm ci</code> line there.</p></details>
      <div class="actions setup-actions">${action(next?.id ?? "blueprint", completed.size ? (next ? "Continue tutorial" : "Build my plan") : "Start chapter 1","primary")}</div>
    </section>
    <section class="section"><header class="section-head"><h2>What you’ll learn</h2><p>Follow the chapters in order for the terminal exercise, or jump back to revisit a concept.</p></header><div class="stack-list">${CHAPTERS.map((l,i) => `<a class="card route-card" href="#${l.id}"><span class="route-num ${completed.has(l.id) ? "done" : ""}">${completed.has(l.id) ? "✓" : String(i+1).padStart(2,"0")}</span><span><strong>${esc(l.title)}</strong><small>${esc(l.full)}</small></span></a>`).join("")}</div></section>
  </div>`;
}

function tabHandlers(root, draw, selected = 0) {
  const buttons = [...root.querySelectorAll("[data-choice]")];
  const go = index => {
    buttons.forEach((b,i) => b.setAttribute("aria-pressed",String(i === index)));
    draw(index);
  };
  buttons.forEach((button,i) => button.addEventListener("click", () => go(i)));
  go(selected);
}

function homeEvents() {
  tabHandlers($("#package-stops"), i => { $("#package-note").textContent = PACKAGE_STOPS[i][3]; });
}

function lesson(chapter,i) {
  const l = LESSONS.find(entry => entry.id === chapter.id);
  const next = CHAPTERS[i+1]?.id ?? "blueprint";
  const previous = CHAPTERS[i-1]?.id ?? "start";
  return `<article class="reading-column tutorial-chapter">
    ${heading(`Chapter ${i+1} of ${CHAPTERS.length}`,chapter.full,chapter.question)}
    <p class="chapter-why">${esc(chapter.why)}</p>
    <p class="working-dir"><span>Working directory</span> <code>.agent-infra-lab/project</code> <a href="#start" data-setup-link>Need setup?</a></p>
    <ol class="steps">${chapter.steps.map(([title, explanation, command, result],j)=>`<li>
      <div class="step-number" aria-hidden="true">${j+1}</div><section class="step-content">
      <h2>${esc(title)}</h2><p>${esc(explanation)}</p>${commandBlock(command)}
      <div class="expected"><p class="label">What you should see</p><pre>${esc(result)}</pre></div>
      </section>
    </li>`).join("")}</ol>
    <div class="callout"><strong>What you just learned</strong>${esc(chapter.takeaway)}</div>
    ${chapter.interactive ? `<details class="details explore-details"><summary>Try a browser example</summary><section class="lab"><h3>${esc(l.lab.title)}</h3><p>${esc(l.lab.question)}</p>
      ${l.lab.options ? `<div id="lab-tabs">${tabs(l.lab.options.map(o=>o[0]),0,"Lab options")}</div>` : '<div id="run-buttons" class="tabs"></div>'}
      <div id="lesson-stage" class="lab-stage" aria-live="polite"></div></section></details>` : ""}
    <details class="details explore-details"><summary>Use this in another project</summary><p>${esc(chapter.transfer)}</p></details>
    <details class="details explore-details"><summary>Terms, tools, and research</summary>
      <dl>${l.terms.map(([t,d])=>`<div class="definition"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
      ${l.details.map(([t,d])=>`<details class="details"><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`).join("")}
      <div class="source-block">${links(l.sources)}</div>
    </details>
    <div class="chapter-end">
      <p>${esc(chapter.handoff)}</p>
      <div class="next"><div class="actions">${action(previous,i ? "Previous" : "Overview","secondary")}${action(next,"Skip for now","secondary")}</div>
      <button id="complete" class="button primary" type="button" data-next="${next}">${completed.has(chapter.id) ? "Continue" : "Mark complete & continue"}</button></div>
    </div>
  </article>`;
}
function lessonEvents(chapter) {
  const l = LESSONS.find(l => l.id === chapter.id);
  if (chapter.interactive && l.id === "evals") {
    const runs = [true,false,true];
    const container = $("#run-buttons");
    container.innerHTML = runs.map((v,i) => `<button type="button" class="chip" data-run="${i}" aria-pressed="${v}"></button>`).join("");
    function draw() {
      container.querySelectorAll("[data-run]").forEach((b,i) => {
        b.textContent = `Run ${i+1} · ${runs[i] ? "Pass" : "Fail"}`;
        b.setAttribute("aria-pressed",String(runs[i]));
      });
      $("#lesson-stage").innerHTML = `<div class="bars">${bar("Attempts that pass", `${runs.filter(Boolean).length} of 3`, runs.filter(Boolean).length / 3 * 100)}</div><p><strong>At least one (pass@3)</strong> · ${runs.some(Boolean) ? "Yes" : "No"}</p><p><strong>All three (pass^3)</strong> · ${runs.every(Boolean) ? "Yes" : "No"}</p>`;
    }
    container.addEventListener("click",e => {
      const view = e.target.closest("[data-run]");
      if (!view) return;
      const index = Number(view.dataset.run);
      runs[index] = !runs[index];
      draw();
    });
    draw();
  } else if (chapter.interactive) {
    tabHandlers($("#lab-tabs"), i => {
      const opt = l.lab.options[i];
      const view = l.id === "context"
        ? '<div class="bars">' + bar("Illustrative input volume", opt[1]+" / 100", opt[1]) + '</div>' + code(opt[2])
        : flow(opt[1],opt[2]) + code(opt[3]);
      $("#lesson-stage").innerHTML = view + `<p class="lab-explain">${esc(opt.at(-1))}</p>`;
    });
  }
  $("#complete").addEventListener("click", e => {
    completed.add(l.id);
    save("tutorial-completed",[...completed]);
    location.hash = e.currentTarget.dataset.next;
  });
}
function playbooks() {
  return heading("Evidence & playbooks","What experienced builders actually do","Compare the results in the report, look at the tradeoffs, and borrow the smallest practice that addresses a real problem.") +
    `<section class="card"><h2>Read the evidence in context</h2><p class="subtle">Percentages are specific to the evaluations shown. Keep baselines and task sets together.</p><div id="study-tabs">${tabs(STUDIES.map(s=>s[0]),0,"Choose a study")}</div><div id="study-panel" aria-live="polite"></div></section>
    <section class="section"><h2>Builder playbooks</h2><div class="grid2">${BUILDERS.map(([name,label,idea,url])=>`<article class="card"><p class="label">${esc(label)}</p><h3>${esc(name)}</h3><p>${esc(idea)}</p>${links([["Primary reference",url]])}</article>`).join("")}</div></section>
    <div class="callout"><strong>Patterns to approach carefully</strong>Large multi-agent queues, global memory daemons, many eager connectors and mandatory spec templates add ongoing cost. The report identifies them as poor defaults for ordinary solo work. Try them only when there is a repeated problem they can solve.</div>
    <div class="next">${action("evals","Previous lesson","secondary")}${action("hosts","Compare hosts")}</div>`;
}
function playbookEvents() {
  tabHandlers($("#study-tabs"),i=>{
    const [name,subject,values,notes,url] = STUDIES[i];
    $("#study-panel").innerHTML = `<h3>${esc(subject)}</h3>${values ? `<div class="bars" aria-label="Task success rate, scale zero to one hundred percent">${values.map(([n,v],j)=>bar(n,v+"%",v,j===values.length-1)).join("")}</div>` : ""}<p>${esc(notes)}</p>${links([["Read "+name+" source",url]])}`;
  });
}
const hostRows = ["Skill directories","Workspace guidance","Path-scoped rules","Lifecycle hook file","Hook details","Custom agents","MCP config","Plugin bundle"];
function hosts() {
  return heading("Compatibility explorer","One goal, different host rules","A host is the app that runs the model and exposes tools. The same workspace capability often needs a different configuration file, syntax, or trust step.") +
    `<section class="card"><h2>Explore a host</h2><p class="subtle">This matrix reflects the supplied report. Treat every path and behavior as a starting point for live compatibility tests.</p><div id="host-tabs">${tabs(HOSTS.map(h=>h[0]),0,"Choose a host")}</div><div id="host-panel" aria-live="polite"></div></section>
    <section class="section"><h2>Four failure modes to test</h2><div class="grid2">
      <div class="card"><h3>Duplicate discovery</h3><p>Some hosts read more than one skill directory. One copy for Codex and another for Claude can surface twice in another host.</p></div>
      <div class="card"><h3>Shadowed guidance</h3><p>A host-specific file can replace or combine with the root map. Test with both files present.</p></div>
      <div class="card"><h3>Wrong hook response</h3><p>Timeout units, working directories and denial signals vary. Test both an allowed and a denied action in an isolated fixture.</p></div>
      <div class="card"><h3>Permission precedence</h3><p>Merging broad permissions can change the effective decision. Preserve existing denies and test rule ordering.</p></div>
    </div></section>
    <div class="next">${action("playbooks","Evidence & playbooks","secondary")}${action("blueprint","Build my plan")}</div>`;
}
function hostEvents() {
  tabHandlers($("#host-tabs"),i=>{
    const [name,...values] = HOSTS[i];
    $("#host-panel").innerHTML = `<table class="matrix"><caption class="label">${esc(name)} workspace settings</caption><tbody>${hostRows.map((key,j)=>`<tr><th scope="row">${esc(key)}</th><td><code>${esc(values[j].trim())}</code></td></tr>`).join("")}</tbody></table><div class="callout"><strong>Watch for</strong>${esc(values.at(-1))}</div>`;
  });
}

const PROFILES = {
 cli: ["TypeScript CLI", "Build the npm tarball, install into a temporary workspace, run the packaged CLI, and assert the expected skill files and wizard behavior.", "npm scripts and the existing Expect harness", "A new category packaged and installed correctly"],
 ios: ["Swift / iOS", "Choose a scheme and simulator, seed a known state, exercise one flow, reopen the app, and keep a targeted screenshot or log.", "Existing Xcode schemes and MobileBuildMCP or simctl", "One simulator flow with behavior checked after relaunch"],
 web: ["Web app", "Start the dev app against known data, drive one user flow in a clean browser, check the state after reload, and retain a trace or screenshot.", "Existing package scripts and Playwright CLI or agent-browser", "One flow that works with a fresh browser session"],
 firebase: ["Firebase / backend", "Run a disposable emulator environment with seeded data. Verify a permitted client action and a denied action with the wrong identity.", "Firebase Emulator Suite and existing Functions tests", "Correct persistence and permissions in the emulator"],
 other: ["Other stack", "Identify the normal entry point, create a disposable fixture and assert the user-visible outcome through that entry point.", "The project’s own runtime and test commands", "One real flow from a clean workspace"]
};
const MODES = {
 keep:["Skills default", "Keep init focused on skills. Add read-only audit and adopt only explicitly selected infrastructure."],
 opt:["Opt-in bootstrap", "Offer read-only audit plus opt-in verify and docs presets. Preview and preserve existing files."],
 full:["Full preset for new repos", "Offer a separate preset for empty workspaces. State its changes before writing, and adopt existing checks when applying individual modules to mature repos."]
};
const INVESTMENTS = {
 verify:["Fast checks", "Expose one project-owned verify command and report failures with their location and fix hint. Supply a small smoke check covering the actual deliverable."],
 runtime:["Runtime proof", "Give the agent a repeatable launch and one realistic acceptance flow. Record the smallest evidence that proves the requested behavior."],
 map:["Repo grounding", "Write a short map with a non-obvious command, invariant or version-matched reference. Measure whether it prevents a real wrong turn."],
 audit:["Read-only audit", "Detect stack and existing verification commands. Flag trust-sensitive config for inspection without executing repo code."],
 hooks:["Automation and sandboxing", "Choose an existing useful check, run it manually, and validate one host’s hook protocol with bounded retries. Isolate any unattended run."]
};
const FAILURES = {
  verify:"A change passes local tests but fails after packaging or deployment.",
  runtime:"A change looks right in code but breaks when a user tries it.",
  map:"The agent uses the wrong command, version or project convention.",
  audit:"A new workspace hides setup gaps or trust-sensitive config.",
  hooks:"A reliable check keeps getting skipped, or an unattended run needs limits."
};
const defaults = {stack:"cli", mode:"keep", first:"verify", hosts:["Codex CLI","Claude Code","Cursor"]};
let choices = {...defaults,...saved("choices",{})};
const selectOptions = (values, current) => Object.entries(values).map(([id,v])=>`<option value="${id}" ${id===current?"selected":""}>${esc(v[0])}</option>`).join("");
function buildPlan() {
  const profile=PROFILES[choices.stack] ?? PROFILES.cli;
  const [scope,scopeNote]=MODES[choices.mode] ?? MODES.keep;
  const [first,firstNote]=INVESTMENTS[choices.first] ?? INVESTMENTS.verify;
  const hostLine=choices.hosts.length ? choices.hosts.join(", ") : "Choose a host before testing adapters";
  const next = choices.first === "audit" ? "Add the first project-owned verification command that the audit finds missing." : "Add a read-only inventory that reports existing checks and gaps.";
  return [
    "# prath-stack adoption plan", "",
    "- Project: "+profile[0],
    "- Problem: "+FAILURES[choices.first],
    "- Host targets: "+hostLine,
    "- Scope: "+scope, "",
    "## First investment · "+first, "",
    scopeNote, firstNote, "",
    "Use the project’s existing tools ("+profile[2]+").", profile[1], "",
    "## What counts as a win", "",
    "Prove: "+profile[3]+".",
    "Compare current setup and the new capability on the same repo revision, model and task. Judge the resulting behavior and record hands-on rework, time and cost.", "",
    "## After the pilot", "",
    next,
    "Add versioned pointers for recurring context misses. Consider hook adapters and stronger isolation when a validated workflow needs them.",
    "Record the before/after evidence and decide whether the change earns a default."
  ].join("\n");
}
function blueprint() {
  return heading("Decision builder","Choose what earns a place in prath-stack","Pick one real project and the failure you most want to avoid. This builds a proposal you can download and edit.") +
    `<div class="builder"><section class="card"><form id="plan-form">
      <fieldset><legend>First project</legend><select name="stack" aria-label="First project">${selectOptions(PROFILES,choices.stack)}</select></fieldset>
      <fieldset><legend>How much should setup change?</legend><select name="mode" aria-label="Setup scope">${selectOptions(MODES,choices.mode)}</select></fieldset>
      <fieldset><legend>What keeps going wrong?</legend><select name="first" aria-label="First problem">${selectOptions(Object.fromEntries(Object.entries(FAILURES).map(([id, problem]) => [id, [problem]])),choices.first)}</select></fieldset>
      <fieldset><legend>Target hosts</legend>${HOSTS.map(([name])=>`<label><input type="checkbox" name="host" value="${esc(name)}" ${choices.hosts.includes(name)?"checked":""}> ${esc(name)}</label>`).join("")}</fieldset>
      </form><p class="subtle tiny">Your selections and lesson progress are stored in this browser when local storage is available.</p></section>
      <aside class="card"><p class="label">Your proposed plan</p><h2 id="plan-title"></h2><p class="subtle" id="plan-scope"></p><pre id="plan-output" class="plan-text" tabindex="0" aria-label="Generated plan"></pre><div class="actions"><button type="button" class="button" id="download">Download Markdown</button><button type="button" class="button secondary" id="copy">Copy plan</button></div><p class="tiny subtle" id="plan-feedback" role="status"></p></aside></div>
    <section class="section"><header class="section-head"><h2>The report’s roadmap</h2><p>The proposal has three tiers. The skills-only install ships today. A read-only audit and an opt-in bootstrapper are possible additions.</p></header><div class="stack-list">
      <div class="card practice-card"><span class="pill">Wave 4</span><div><h3>Inventory and installer hardening</h3><p>Detect relevant stacks and trust-sensitive files, tighten file handling, and verify host discovery before adding targets.</p></div></div>
      <div class="card practice-card"><span class="pill">Wave 5</span><div><h3>Runtime evidence and evaluation</h3><p>Exercise a representative flow on each priority platform. Try a separate review only where it has a distinct purpose. Use clean acceptance tasks to measure the result.</p></div></div>
      <div class="card practice-card"><span class="pill">Wave 6</span><div><h3>Stack-aware bootstrap</h3><p>Offer exact verify and smoke commands, a small doc index and repo-local decisions. Keep these options narrow and preserve existing setup.</p></div></div>
      <div class="card practice-card"><span class="pill">Wave 7</span><div><h3>Host hooks and sandbox presets</h3><p>Translate common events to native integrations when tests justify them. Offer stronger isolation for unattended jobs.</p></div></div>
    </div></section>
    <div class="callout"><strong>A small first bet</strong>Try an existing check through one discoverable entry point, and exercise one real user flow. Use the before-and-after result to decide what should become reusable infrastructure.</div>
    <div class="next">${action("hosts","Host compatibility","secondary")}${action("library","Research library")}</div>`;
}
function planEvents() {
  const form = $("#plan-form");
  const draw = () => {
    $("#plan-output").textContent = buildPlan();
    $("#plan-title").textContent = `Start with ${INVESTMENTS[choices.first][0].toLowerCase()}`;
    $("#plan-scope").textContent = PROFILES[choices.stack][0] + " · " + MODES[choices.mode][0];
  };
  draw();
  form.addEventListener("change",()=>{
    const data=new FormData(form);
    choices={stack:data.get("stack"),mode:data.get("mode"),first:data.get("first"),hosts:data.getAll("host")};
    save("choices",choices);
    $("#plan-feedback").textContent="Plan updated.";
    draw();
  });
  $("#download").addEventListener("click",()=>{
    const url=URL.createObjectURL(new Blob([buildPlan()],{type:"text/markdown"}));
    const a=document.createElement("a");
    a.href=url;
    a.download="prath-stack-adoption-plan.md";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    $("#plan-feedback").textContent="Markdown download requested.";
  });
  $("#copy").addEventListener("click",async()=>{
    try {
      await navigator.clipboard.writeText(buildPlan());
      $("#plan-feedback").textContent="Copied the plan.";
    } catch {
      const selection=window.getSelection();
      const range=document.createRange();
      range.selectNodeContents($("#plan-output"));
      selection.removeAllRanges();
      selection.addRange(range);
      $("#plan-feedback").textContent="Plan selected. Press your system copy shortcut.";
    }
  });
}
function library() {
  return heading("Research library","Look up a term or source","Use this when you encounter an unfamiliar tool or want the original reference behind a recommendation.") +
    `<section class="card"><div class="library-controls">
    <label for="search" class="search-label">Search the library</label><input id="search" class="search" type="search" placeholder="Try sandbox, Playwright, or ADR">
    </div><div id="library-tabs">${tabs(["Glossary","Sources","Reference patterns"],0,"Library view")}</div><p id="results" class="tiny subtle" role="status"></p><div id="library-results" class="grid2 library-grid"></div></section>
    <div class="section"><a class="button secondary" href="research.md" download="agentic-infra-research.md">Download the original research</a></div>`;
}
function libraryEvents() {
  let mode=0;
  const glossary=LESSONS.flatMap(l=>l.terms.map(([term,definition])=>[term,definition,l.id,l.title]));
  const show = () => {
    const words=$("#search").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches=values=>words.every(word=>values.join(" ").toLowerCase().includes(word));
    let list=[];
    if (mode === 0) list=glossary.filter(matches).map(([term,definition,id,title])=>`<article class="card"><h3>${esc(term)}</h3><p>${esc(definition)}</p><a href="#${id}">${esc(title)}</a></article>`);
    if (mode === 1) list=REFERENCES.filter(x=>matches(Object.values(x))).map(({url,section,context})=>{
      const pretty=new URL(url);
      return `<article class="card"><p class="label">${esc(pretty.hostname)}</p><p>${esc(context || section)}</p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(pretty.pathname.replace(/\/$/,"").split("/").pop() || pretty.hostname)}</a></article>`;
    });
    if (mode === 2) list=PATTERNS.filter(matches).map(([title,summary,snippet])=>`<article class="card"><h3>${esc(title)}</h3><p>${esc(summary)}</p>${code(snippet)}</article>`);
    $("#results").textContent=`${list.length} ${list.length===1?"result":"results"}`;
    $("#library-results").innerHTML=list.join("") || '<p>No matches. Try a different term.</p>';
  };
  $("#search").addEventListener("input",show);
  tabHandlers($("#library-tabs"),i=>{mode=i;show();});
}

function render(moveFocus) {
  const hash=location.hash.slice(1);
  page=keys.includes(hash) ? hash : "start";
  const index=CHAPTERS.findIndex(l=>l.id===page);
  const title=info[page] ?? CHAPTERS[index].title;
  document.title=`${title} · prath-stack`;
  $("#crumb").textContent=title;
  nav();
  const main=$("#main");
  let content, setup;
  if (index>=0) {
    content=lesson(CHAPTERS[index],index);
    setup=()=>lessonEvents(CHAPTERS[index]);
  } else {
    const routes = {start:[home,homeEvents],playbooks:[playbooks,playbookEvents],hosts:[hosts,hostEvents],blueprint:[blueprint,planEvents],library:[library,libraryEvents]};
    const [view, events] = routes[page];
    content=view();
    setup=events;
  }
  main.innerHTML=`<div class="limit">${content}</div>`;
  setup();
  menu(false);
  window.scrollTo(0,0);
  if (hash === "setup") {
    $("#setup").scrollIntoView({block:"start"});
    if (moveFocus) $("#setup").focus({preventScroll:true});
  } else if (moveFocus) main.focus({preventScroll:true});
}
$("#main").addEventListener("click", async e => {
  const setupLink = e.target.closest("[data-setup-link]");
  if (setupLink) {
    e.preventDefault();
    location.hash = "setup";
    return;
  }
  const button = e.target.closest("[data-copy-command]");
  if (!button) return;
  const block = button.closest(".command-block");
  const source = $("pre code",block);
  const status = $(".command-status",block);
  status.hidden = false;
  try {
    await navigator.clipboard.writeText(source.textContent);
    status.textContent = "Copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(source);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = "Command selected. Press your system copy shortcut.";
  }
});
window.addEventListener("hashchange",()=>render(true));
render(false);
