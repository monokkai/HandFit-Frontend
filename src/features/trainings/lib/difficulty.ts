export const getDifficultyColorScheme = (difficulty: string) =>
  difficulty === "easy" ? "green" : difficulty === "medium" ? "orange" : "red";
