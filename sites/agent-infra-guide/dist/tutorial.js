const SETUP = [
  "node sites/agent-infra-guide/lab.mjs setup",
  "cd .agent-infra-lab/project",
  "npm ci --ignore-scripts --no-audit --no-fund --cache ../npm-cache"
].join("\n");

const CHAPTERS = [
  {
    id:"grounding", title:"Start with a map", full:"Give the agent a place to start",
    question:"A user installed prath-stack and chose mobile-design. The CLI printed “Missing bundled skill.” Where should the agent look first?",
    why:"A repo can tell an agent which commands are available. It takes a project-specific note to explain why the copy in the source folder might differ from the one a user installed. Helping the agent find the relevant facts is called grounding.",
    steps:[
      ["Open the workspace note","Run this inside the copied project. Read the acceptance line. It describes what the installed command must do.","cat AGENTS.md","The packaged CLI must successfully install mobile-design."],
      ["Confirm the source copy exists","If this file exists, the skill author did their part. Look next at what actually ships.","ls skills/mobile-design/SKILL.md","skills/mobile-design/SKILL.md"]
    ],
    takeaway:"Put instructions the agent would otherwise have to guess in a short workspace guide. In a larger project, point to the relevant module, command and versioned docs.",
    transfer:"In an iOS repo, name the app scheme and simulator test command. In a Firebase repo, distinguish the local emulator command from deployment.",
    handoff:"We found the source file. Now find out why the project’s normal tests stayed green."
  },
  {
    id:"checks", title:"Find the missing check", full:"Find what the tests missed",
    question:"The skill is on disk. Are the existing tests enough to show that someone can install it?",
    why:"The source tests build the CLI inside the project, where the skill folder is available. npm ships only the files selected by its package configuration. Checking the package is a separate question.",
    steps:[
      ["Run the existing source tests","The lab wrapper puts temporary files in the lab. Watch the test summary.","npm run lab:test","The source tests pass. The optional interactive test can skip if Expect is unavailable."],
      ["Ask what npm would ship","The package check compares the skill names in the catalog with the files npm would pack. This failure is intentional. It should point at one missing file.","npm run verify:package","FAIL Package contents\nMissing: skills/mobile-design/SKILL.md\nCheck the files list in package.json."]
    ],
    takeaway:"A check that returns an actionable failure before the work moves forward creates backpressure. This one names both the missing file and where to fix it.",
    transfer:"Use a quick check for your stack’s real failure modes. A web build can pass while a required asset is absent from the deployment directory.",
    handoff:"The package list explains the failure. Next, reproduce what the user experienced and fix it."
  },
  {
    id:"runtime", title:"Fix and prove it", full:"Install what the user gets",
    question:"Can you make the installed command work in a clean workspace?",
    why:"The package listing tells us the file should be there. A smoke test goes one step further. It puts the actual tarball in a clean consumer workspace and performs one important action.",
    steps:[
      ["Reproduce the user’s failure","This command builds and packs the copied CLI, installs the resulting tarball into a fresh consumer folder, and runs the installed command. The first run should fail.","npm run verify:install","FAIL prath-stack: Missing bundled skill: mobile-design\nConsumer: ../runs/consumer-…"],
      ["Fix the copied package manifest","The files array is the list of files npm includes. Replace the narrow list with the whole skills directory. This edits only the copied package.json. You can also make the same edit in your editor.",`npm pkg set 'files=["dist/","skills/"]' --json`,"package.json now includes dist/ and skills/."],
      ["Run the same checks again","The install check uses a new consumer folder every time. It checks that the installed CLI copied the real skill file byte for byte.","npm run verify:package\nnpm run verify:install","PASS Package contains every catalog skill.\nPASS Installed CLI copied mobile-design unchanged."]
    ],
    takeaway:"Save evidence that matches the claim. Here it's a real install result and a path to the generated workspace. A screenshot can prove what was visible, and a replayable test can prove how the feature behaved.",
    transfer:"For web, drive a browser flow and reload to check persistence. For iOS, launch the build you just made in a simulator and reopen the saved item. For an API, call it against disposable data and inspect the response and the resulting state.",
    handoff:"Now that the check works, make its output easy for an agent to use."
  },
  {
    id:"context", title:"Keep feedback readable", full:"Show the clue the agent needs",
    question:"How much of the npm packing output should the agent need to read for the next decision?",
    why:"Context is the material the model has available for a turn. A complete file listing is useful during investigation. Once you know which condition matters, small output makes it easier to see the signal.",
    steps:[
      ["See the full package listing","Ask npm what it would pack. Notice the mix of sizes, metadata, and individual files.","npm pack --dry-run --ignore-scripts","npm lists the package contents and tarball details."],
      ["Ask one focused question","Run the check that compares the contents against the catalog. If it fails, you get a short list of what is missing.","npm run verify:package","PASS Package contains every catalog skill."]
    ],
    takeaway:"Give agents compact feedback and keep the raw details reachable. Use targeted searches, local docs and tools when they answer a specific question.",
    transfer:"A browser accessibility tree can give the agent button names and roles. Pull in screenshots for visual questions and traces for otherwise hard-to-reproduce failures.",
    handoff:"The command is now useful on its own. Decide when it should run automatically."
  },
  {
    id:"hooks", title:"Automate the right moment", full:"Run the check at the right moment",
    question:"What if the agent forgets to run the packaging check before claiming the change is done?",
    why:"A hook runs a command when a host event occurs. A completion gate can use the result to accept the check or send the agent back to the fix. Get the command working on its own before attaching it to an event.",
    steps:[
      ["Try a completion gate by hand","This is the same package check with a completion decision. The lab installs no host hook. A failing run would return a nonzero status to its caller.","npm run lab:gate","PASS Package contains every catalog skill.\nCompletion gate: accept this check."]
    ],
    takeaway:"Automate cheap checks that catch recurring misses. Keep harder checks available on demand or in CI. Each agent host needs its own event and response adapter.",
    transfer:"Run a fast check of the changed module after an edit if that check regularly catches mistakes. Reserve slower app flows for completion or CI.",
    handoff:"The checks passed. Decide when a person or a second agent would add another kind of evidence.",
    interactive:true
  },
  {
    id:"review", title:"Review what matters", full:"Give a reviewer the right evidence",
    question:"Would a second reviewer help here? What should they inspect?",
    why:"An independent reviewer starts without the builder’s conversation. That can reveal a missed requirement, but a second call costs time and tokens. A focused review package gives them a concrete question to answer.",
    steps:[
      ["Compare the manifests","Look for the one change that fixes the bug. The diff command normally exits with 1 when files differ.","diff -u ../baseline-package.json package.json","The files array now includes all of skills/."],
      ["See the acceptance result alongside it","Ask whether the evidence proves the requested behavior. Both runs use the same check.","npm run lab:results","FAIL … Missing bundled skill: mobile-design\nPASS Installed CLI copied mobile-design unchanged."]
    ],
    takeaway:"For this narrow fix, the diff and the install check give adequate evidence. If it also changed replacement behavior or workspace permissions, ask a reviewer to check those risks against the diff and acceptance tests.",
    transfer:"For a migration, give a second reviewer the intended invariants, rollback steps, and representative replay evidence. Avoid asking for a review that duplicates your linter.",
    handoff:"Those two install runs started fresh. Let’s look at the boundary around them.",
    interactive:true
  },
  {
    id:"sandbox", title:"Contain the experiment", full:"Know where the agent can work",
    question:"Where did the earlier commands put their effects? Could you safely repeat them?",
    why:"The lab uses a disposable project and fresh consumer folders to contain ordinary test effects. An OS sandbox is a stronger boundary that restricts where a process can read, write, or connect.",
    steps:[
      ["Find the generated folders","The two consumer directories belong to the install runs. Your source project sits outside this lab.","pwd\nls ../runs","…/prath-stack/.agent-infra-lab/project\nconsumer-…\nconsumer-…"]
    ],
    takeaway:"Use disposable state for repeatable tests. Use real permission boundaries and bounded retries for unattended agents. Git ignore rules keep files out of version control and provide no access restrictions.",
    transfer:"Use a disposable backend or emulator with seeded data. Give unattended work its own sandbox and narrowly scoped access to the services it actually needs.",
    handoff:"You can reproduce both outcomes in a clean workspace. Now decide which part belongs in prath-stack.",
    interactive:true
  },
  {
    id:"evals", title:"Measure the improvement", full:"Decide what’s worth keeping",
    question:"Did the added infrastructure change an outcome you care about?",
    why:"The two recorded runs establish a defect and a fix. An agent eval asks a different question. Does an agent make fewer mistakes when you give it the new infrastructure, starting from the same task and faulty baseline?",
    steps:[
      ["Read the evidence you collected","Review the failed and passing runs. The same assertion judged both. This is evidence for the packaging fix and a usable acceptance check for a future agent trial.","npm run lab:results","1. FAIL … Missing bundled skill: mobile-design\n2. PASS Installed CLI copied mobile-design unchanged."]
    ],
    takeaway:"Add the smallest capability that catches a real failure. To measure agent improvement, keep the model, task and acceptance test fixed, then compare fresh runs with and without that capability. Track first-pass success, time, cost and how much you had to intervene.",
    transfer:"A read-only audit can inventory missing commands and trust-sensitive config before you make changes. Telemetry can show where tool calls, retries and tokens go once you start measuring repeated work.",
    handoff:"Use the decision builder to choose one project and the first check or workflow to try.",
    interactive:true
  }
];

const PACKAGE_STOPS = [
  ["Source folder", "skills/mobile-design/SKILL.md", "Present", "The project contains the skill, so direct source tests can see it."],
  ["npm tarball", "package.json → files", "Missing", "The seeded files list includes the other skill folders and leaves mobile-design out."],
  ["Installed CLI", "prath-stack init --skills mobile-design", "Fails", "The command can only access what the installed package contains."]
];
