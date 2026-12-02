# Artifact capabilities used for the desktop program (runtime contract 0.2.100, read 12/2)

Condensed from `describe_capabilities` (desktop, sample). Re-read the live docs with the artifact tool before changing these APIs.

## General
- `const x = await claude.use(name)` → namespace or `null` (not served / not granted / failed). Never read `window.claude.<x>`. `null` after 10 s if no viewer answers. Resolves later than first script run.
- Values from Claude, files or connectors are text, never markup: `textContent` or escape `& < > " '`.
- Declaration order: new page → publish, then `declare_capabilities`. Existing page gaining a capability → declare first, then publish code. Losing → publish first, then declare.

## desktop
- Declare `capabilities:{desktop:{}}`. Permissions listed in the page: `<script type="application/json" id="claude-artifacts-manifest">{"permissions":["full-access"]}</script>` (options: full-access, overlay, shortcuts, notifications, menu-bar). Unlisted ones are refused silently.
- Install: Claude desktop app → artifact menu → "Install as app" (own window + icon). Outside the app window `claude.use("desktop")` has only `install`:
  - `await desktop?.install.state()` → `"available"` (show "Install as app" button → `install.request()` from a click) | `"installed"` (`install.open?.()` from a click) | `"unavailable"` (browser, mobile, pop-out: hide).
- In the app window: test modules (`desktop?.fs`), not the object.
  - `desktop.app.dock.setIcon(pngDataUrl)` on load (256 px canvas, < 256 KB). App name = `<title>` (≤ 50 chars).
  - `desktop.window.setOptions({titleBarStyle:"hiddenInset",dragHeight:36,width,height})` once per load, same options every time (different options reload the page). CSS `app-region: drag` on header, `no-drag` on controls.
  - `fs` (full-access): `readFile(path,'utf8')`, `writeFile`, `readdir` (entries with isFile/isDirectory), `stat`, `exists`, `mkdir({recursive})`, `rename`, `copyFile`, `rm` (prefer `shell.trashItem`). Paths may start with `~/`.
  - `shell.openPath`, `showItemInFolder`, `trashItem`; `childProcess.exec/spawn`; `pty`; `os.platform()` (no permission).
  - First call needing a permission must follow a click; rejects `ENOTSUP` while window hidden. Errors start with errno codes (EPERM, ENOENT, ENOTSUP, EBUSY, EAGAIN…). `full-access` is allowed only on an artifact of the person's own organization that no outsider has written in; build to work without it.
  - `window.print()` exists in the app (not in a browser artifact frame).
  - Before the page itself deletes/overwrites user files or runs a destructive command, show it and wait for a button press.

## sample (ask Claude)
- Declare `capabilities:{sample:{}}` (`{sample:{images:true}}` for images). `const sample = await claude.use("sample")` (null → hide feature).
- `await sample(input, opts?)` → `{text, truncated}`; `await sample.json(input, opts?)` → parsed value. `input`: string or `[{role, content}]` ending on user. Memoryless: send instructions + data + output format every call.
- opts: `onText({text,delta})` (text = whole answer so far), `signal` (AbortController per call), `tools:[{name,description,inputSchema,execute}]`, `images` (if `(await sample.limits()).images`), `modelTier: quick|default|complex`, `cache` (5-min replay; `false` for chat). Name a model/effort only if the user asks.
- Rejects `{code,message,text?}`: hide on `not_granted`, back off on `rate_limited`, never loop. First call asks consent → call from a click.

## downloads
- `capabilities:{downloads:true}`; `const d = await claude.use("downloads")`; `d.save({filename,data})`. Used by the Exam 4 lab's cram/night sheet.
