import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "./smoother";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.instance?.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  const landingText = new SplitText(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const role = document.querySelector<HTMLElement>(".landing-role");
  if (role && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // Reveal the role once with the intro, then hold still.
    const split = new SplitText(role, { type: "chars,lines", linesClass: "split-h2" });
    gsap.fromTo(
      split.chars,
      { autoAlpha: 0, yPercent: 120 },
      { autoAlpha: 1, yPercent: 0, duration: 1, stagger: 0.025, ease: "expo.out", delay: 1 }
    );
  }
}