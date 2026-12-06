// entries-ai-video-formula — main.ts
// Writes the 3-Lock Formula for AI animation video to /output/entry.txt.
// Deterministic, no network, no dependencies. Run with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "THE 3-LOCK FORMULA FOR AI ANIMATION",
  "LOCK 1 \u2014 CHARACTER: bible \"Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D.\" Render front/side/back + 3 expressions, seed 42, save milo-ref.png; paste the bible verbatim + seed 42 + ref in every prompt.",
  "LOCK 2 \u2014 SOUND: one cloned voice per character (Milo = warm, slow); SFX rain loop -18dB; score piano 60bpm C major -20dB under dialogue; same stems every scene; master -14 LUFS, 48kHz.",
  "LOCK 3 \u2014 LOOK: 9:16, 24fps, Pixar 3D, soft warm light, motion 5/10, denoise 0.35, same style line in every prompt.",
  "TEMPLATE: \"[STYLE] [BIBLE] [ACTION] [SETTING], [LIGHT], [CAMERA]. Seed 42, ref milo-ref.png.\"",
  "WORKFLOW: stills > image-to-video > voice > CapCut.",
  "MILO & THE RAIN LANTERN: S1 rain walk, lantern unlit, wide; S2 lantern glows gold, rain turns to sparkles, close-up; S3 friends under one umbrella, group shot.",
  "HANDOFF: each scene's last frame is the next scene's first frame; any changed scarf or eyes = re-render at seed 42.",
].join("\n");

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
writeFileSync(`${process.env.MAKEFUN_OUTPUT_DIR ?? "/output"}/entry.txt`, ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters)`);
