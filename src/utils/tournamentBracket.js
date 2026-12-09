export function shuffleTeams(teams) {
  const shuffled = [...teams];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function isPowerOfTwo(number) {
  return (
    Number.isInteger(number) &&
    number >= 2 &&
    Number.isInteger(Math.log2(number))
  );
}

export function generateSingleElimination(teams) {
  if (!isPowerOfTwo(teams.length)) {
    throw new Error("تعداد تیم‌ها باید توانی از عدد ۲ باشد.");
  }

  const shuffledTeams = shuffleTeams(teams);

  const totalRounds = Math.log2(teams.length);

  const matches = [];

  for (let round = 1; round <= totalRounds; round++) {
    const matchCount = teams.length / 2 ** round;

    for (let index = 0; index < matchCount; index++) {
      const isFirstRound = round === 1;

      matches.push({
        id: `round-${round}-match-${index + 1}`,

        round,

        position: index + 1,

        teamAId: isFirstRound ? shuffledTeams[index * 2].id : null,

        teamBId: isFirstRound ? shuffledTeams[index * 2 + 1].id : null,

        scoreA: null,
        scoreB: null,
        winnerId: null,

        scheduledAt: "",

        status: isFirstRound ? "ready" : "waiting",

        nextMatchId:
          round < totalRounds
            ? `round-${round + 1}-match-${Math.floor(index / 2) + 1}`
            : null,

        nextSlot: index % 2 === 0 ? "teamAId" : "teamBId",
      });
    }
  }

  return matches;
}

export function getRoundName(round, totalRounds) {
  const remainingRounds = totalRounds - round;

  if (remainingRounds === 0) return "فینال";

  if (remainingRounds === 1) return "نیمه‌نهایی";

  if (remainingRounds === 2) return "یک‌چهارم نهایی";

  return `مرحله ${round.toLocaleString("fa-IR")}`;
}

export function recordMatchResult(matches, matchId, scoreA, scoreB) {
  const match = matches.find((item) => item.id === matchId);

  if (!match) {
    throw new Error("مسابقه پیدا نشد.");
  }

  if (match.status !== "ready" || !match.teamAId || !match.teamBId) {
    throw new Error("این مسابقه آماده ثبت نتیجه نیست.");
  }

  if (
    !Number.isInteger(scoreA) ||
    !Number.isInteger(scoreB) ||
    scoreA < 0 ||
    scoreB < 0 ||
    scoreA === scoreB
  ) {
    throw new Error("نتیجه مسابقه معتبر نیست.");
  }

  const winnerId = scoreA > scoreB ? match.teamAId : match.teamBId;

  return matches.map((item) => {
    if (item.id === matchId) {
      return {
        ...item,
        scoreA,
        scoreB,
        winnerId,
        status: "completed",
      };
    }

    if (item.id === match.nextMatchId) {
      const updatedMatch = {
        ...item,
        [match.nextSlot]: winnerId,
      };

      return {
        ...updatedMatch,

        status:
          updatedMatch.teamAId && updatedMatch.teamBId ? "ready" : "waiting",
      };
    }

    return item;
  });
}
