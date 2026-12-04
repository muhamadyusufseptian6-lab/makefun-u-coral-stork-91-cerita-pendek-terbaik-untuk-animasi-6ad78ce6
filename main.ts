import { mkdirSync, writeFileSync } from "node:fs";

// "Kios Foto Besok" — one complete short story (Indonesian), written for AI
// animation: a photo kiosk that prints tomorrow, a boy who spends a whole day
// running from an empty chair, and a last line that turns the premise into a
// price. Deterministic: the same bytes on every run, no network, no input.
const STORY = `Di gang belakang pasar, ada kios foto yang mencetak gambar besok. Setiap pagi, Raka memasukkan koin, dan keluarlah foto dirinya besok: Raka makan bakso, Raka kehujanan, Raka tertawa. Suatu pagi fotonya berbeda: Raka menangis di samping kursi kosong. Sehari penuh ia berlari menghindari kursi itu — ia tak duduk, tak berhenti, tak pulang. Ia mengira kursi kosong itu berarti seseorang pergi. Menjelang magrib, kakinya menyerah, dan ia pulang. Di ruang tamu, neneknya duduk sendiri, menatap dua gelas teh yang sudah dingin. 'Kamu ke mana saja, Nak? Nenek menunggumu seharian.' Raka menatap foto di sakunya — dan foto itu berubah. Kini di dalamnya ada dua orang di kursi itu: ia dan neneknya, tertawa, dua gelas teh masih mengepul. Di bawahnya tertulis: BESOK BISA DIUBAH. HARGA: SATU HARI BERSAMA.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
