export const formatTrainingGoal = (goal: string) => {
  switch (goal) {
    case "WeightGain":
      return "Weight Gain";
    case "WeightLoss":
      return "Weight Loss";
    case "Cardio":
      return "Cardio Training";
    default:
      return goal;
  }
};
