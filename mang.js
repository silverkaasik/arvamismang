const readline = require("node:readline/promises");
const fs = require("node:fs");
const path = require("node:path");
const { stdin, stdout } = require("node:process");

const input = readline.createInterface({ input: stdin, output: stdout });
const leaderboardPath = path.join(process.cwd(), "edetabel.json");
const leaderboardLimit = 10;
const minimumMaximum = 2;
const allowedMaximum = 1_000_000;

async function askInteger(prompt, minimum, maximum) {
  while (true) {
    const answer = (await input.question(prompt)).trim();
    const number = Number(answer);

    if (Number.isInteger(number) && number >= minimum && number <= maximum) {
      return number;
    }

    console.log(`Sisesta täisarv vahemikus ${minimum}–${maximum}.`);
  }
}

function loadLeaderboard() {
  if (!fs.existsSync(leaderboardPath)) {
    return [];
  }

  const leaderboard = JSON.parse(fs.readFileSync(leaderboardPath, "utf8"));
  if (!Array.isArray(leaderboard)) {
    throw new Error("Edetabeli fail ei sisalda oodatud loendit.");
  }

  return leaderboard;
}

function saveScore(name, score) {
  const leaderboard = loadLeaderboard();
  leaderboard.push({ nimi: name, skoor: score });
  leaderboard.sort((first, second) => second.skoor - first.skoor);
  const topScores = leaderboard.slice(0, leaderboardLimit);

  fs.writeFileSync(leaderboardPath, JSON.stringify(topScores, null, 2), "utf8");
  return topScores;
}

function showLeaderboard(leaderboard) {
  console.log("\nEdetabel:");
  leaderboard.forEach((entry, index) => {
    console.log(`${index + 1}. ${entry.nimi} — ${entry.skoor} punkti`);
  });
}

async function play() {
  const nameAnswer = (await input.question("Mis su nimi on? ")).trim();
  const name = nameAnswer || "Mängija";
  console.log(`Tere, ${name}!`);

  const maximum = await askInteger(
    `Vali maksimumarv (${minimumMaximum}–${allowedMaximum}): `,
    minimumMaximum,
    allowedMaximum,
  );
  const secretNumber = Math.floor(Math.random() * maximum) + 1;
  let score = 10;

  while (true) {
    const guess = await askInteger(`Arva number 1–${maximum}: `, 1, maximum);

    if (guess < secretNumber) {
      score -= 1;
      console.log(`Suurem! Skoor: ${score}`);
    } else if (guess > secretNumber) {
      score -= 1;
      console.log(`Väiksem! Skoor: ${score}`);
    } else {
      console.log(`Õige, ${name}! Lõppskoor: ${score}`);
      showLeaderboard(saveScore(name, score));
      break;
    }
  }
}

play()
  .catch((error) => {
    console.error(`Mängu käivitamisel tekkis viga: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => input.close());
