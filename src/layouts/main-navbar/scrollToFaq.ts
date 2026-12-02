export const handleFaqLinkClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
) => {
  if (href.includes("#faq-section")) {
    e.preventDefault();
    const element = document.getElementById("faq-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }
};
