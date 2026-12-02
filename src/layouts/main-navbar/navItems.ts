export interface NavbarItem {
  href: string;
  label: string;
  authOnly?: boolean;
  guestOnly?: boolean;
}

const navItems: NavbarItem[] = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/about-us",
    label: "About",
  },
  {
    href: "/pricing",
    label: "Pricing",
  },
  {
    href: "/trainings",
    label: "Trainings",
    authOnly: true,
  },
  {
    href: "/profile",
    label: "Profile",
    authOnly: true,
  },
];

export const getTopMenuItems = (isLoggedIn: boolean) =>
  navItems
    .filter((item) => (isLoggedIn ? !item.guestOnly : !item.authOnly))
    .filter((item) => !["/trainings", "/profile"].includes(item.href));

export default navItems;
