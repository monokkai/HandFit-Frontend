import { API_URL, TRAINING_URL } from "@/shared/config/api.config";

const jsonHeaders = (token: string | null) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});

const getToken = () => localStorage.getItem("token");

export async function fetchTrainingOverview(userId: number, token: string) {
  const headers = jsonHeaders(token);

  const [workoutsResponse, userProfileResponse] = await Promise.all([
    fetch(`${TRAINING_URL}/workouts`, { headers }),
    fetch(`${TRAINING_URL}/user-profiles/${userId}`, { headers }),
  ]);

  if (!workoutsResponse.ok) {
    throw new Error("Failed to fetch workouts");
  }

  const workouts = await workoutsResponse.json();
  let profile = { totalXP: 0, currentLevel: 1 };

  if (userProfileResponse.ok) {
    profile = await userProfileResponse.json();
  }

  return { workouts, profile };
}

export function saveWorkoutCompletion(userId: number, workoutId: number) {
  return fetch(`${API_URL}/user-workouts`, {
    method: "POST",
    headers: jsonHeaders(getToken()),
    body: JSON.stringify({
      userId,
      workoutId,
      completionTime: 60,
      actualRepeats: 1,
      score: 100,
    }),
  });
}

export function updateProfileStats(
  userId: number,
  stats: { totalXP: number; totalWorkouts: number; currentLevel: number },
) {
  return fetch(`${API_URL}/user-profiles/${userId}`, {
    method: "PATCH",
    headers: jsonHeaders(getToken()),
    body: JSON.stringify(stats),
  });
}

export function saveLevelCompletion(userId: number, levelId: number) {
  return fetch(`${API_URL}/user-level`, {
    method: "POST",
    headers: jsonHeaders(getToken()),
    body: JSON.stringify({
      userId,
      levelId,
      isCompleted: true,
      completionDate: new Date().toISOString(),
    }),
  });
}
