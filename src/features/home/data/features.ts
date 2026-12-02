export type Feature = {
  eyebrow: string;
  title: string;
  text: string;
  button: string;
  href: string;
  image: string;
  alt: string;
  imageWidth: string;
  reverse: boolean;
};

const features: Feature[] = [
  {
    eyebrow: "ANALYTICS",
    title: "Smart Fitness Analytics Dashboard",
    text: "Experience a revolutionary way to track your fitness journey with our intelligent analytics dashboard. Monitor workouts, progress, and achievements in real-time, making your fitness goals more achievable than ever.",
    button: "Start Training",
    href: "/trainings",
    image: "http://localhost:80/photo/macbook.png",
    alt: "MacBook with website",
    imageWidth: "100%",
    reverse: false,
  },
  {
    eyebrow: "WORKOUTS",
    title: "Personalized Workout Plans",
    text: "Get customized workout routines tailored to your fitness level and goals. Our system adapts to your progress, ensuring you're always challenged but never overwhelmed.",
    button: "View Plans",
    href: "/pricing",
    image: "http://localhost:80/photo/iphone.png",
    alt: "Workout plans interface",
    imageWidth: "45%",
    reverse: true,
  },
];

export default features;
