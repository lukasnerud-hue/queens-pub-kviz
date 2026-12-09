// Bodování ve stylu Kahoot! Classic. Čistá logika bez vazby na hru nebo UI —
// jediné místo, které je potřeba upravit, když se má bodování změnit.
//
//   points = round(1000 × (2/3 + 1/3 × remainingTime / totalTime))
//
// Správná odpověď dává 667–1000 bodů podle rychlosti, špatná nebo žádná odpověď 0.
// Vzorec pracuje s poměrem zbývajícího času, takže funguje pro libovolný limit.

const MAX_POINTS = 1000;
const BASE_SHARE = 2 / 3; // podíl bodů za samotnou správnost
const SPEED_SHARE = 1 / 3; // podíl bodů za rychlost

function calculatePoints({ correct, remainingMs, totalMs }) {
  if (!correct) return 0;
  if (!(totalMs > 0)) return Math.round(MAX_POINTS * BASE_SHARE);
  const ratio = Math.min(1, Math.max(0, remainingMs / totalMs));
  const points = Math.round(MAX_POINTS * (BASE_SHARE + SPEED_SHARE * ratio));
  return Math.min(MAX_POINTS, Math.max(0, points));
}

// Procentuální úspěšnost = správné odpovědi z všech položených otázek
// (nezodpovězená otázka se počítá jako neúspěch).
function successRate({ correct = 0, wrong = 0, skipped = 0 }) {
  const asked = correct + wrong + skipped;
  return asked > 0 ? Math.round((correct / asked) * 100) : 0;
}

module.exports = { MAX_POINTS, calculatePoints, successRate };
