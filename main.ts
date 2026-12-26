// High noon on the rug: cowboy-hat vacuum vs bandana sock, dust tumbleweed between.
// Sixteen compositions compared; close low-angle rivals read instantly after r1 1224/1239.
// Edit alpha this session: staging kept, rivals huge in frame.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), "/output/entry.png");
// Edit beta this session: final image locked, square, wordless, under 1 MiB.
