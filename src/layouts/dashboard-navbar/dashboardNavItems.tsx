import { IconType } from "react-icons";
import { FaDumbbell, FaUserCircle } from "react-icons/fa";
import { IoMdTrophy } from "react-icons/io";

export type DashboardNavItem = {
  label: string;
  icon: IconType;
  path: string;
};

export const dashboardNavItems: DashboardNavItem[] = [
  { label: "Trainings", icon: FaDumbbell, path: "/trainings" },
  { label: "Profile", icon: FaUserCircle, path: "/profile" },
  { label: "Rewards", icon: IoMdTrophy, path: "/rewards" },
];

export const isNavItemActive = (pathname: string | null, path: string) =>
  !!pathname && (pathname === path || pathname.startsWith(`${path}/`));

export const formatStreakDays = (days: number) =>
  `${days} ${days === 1 ? "day" : "days"}`;
