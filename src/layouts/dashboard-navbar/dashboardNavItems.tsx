import { IoMdTrophy } from "react-icons/io";

export const dashboardNavItems = [
  {
    label: "Rewards",
    icon: <IoMdTrophy size={20} />,
    path: "/rewards",
  },
];

export const formatStreak = (days: number) =>
  `Current Streak: ${days} ${days === 1 ? "day" : "days"}`;
