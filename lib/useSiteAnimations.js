"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });
const CIRC = 2 * Math.PI * 44;

/** All scroll + intro animations for the page. Pass the root ref. */
export function useSiteAnimations(root) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      document.querySelectorAll(".ring .bar").forEach((b) => {
        b.style.strokeDasharray = CIRC;
        b.style.strokeDashoffset = CIRC * 0.4;
      });
      const fillStats = (scope) => {
        const bar = scope.querySelector(".ring .bar"), num = scope.querySelector(".count"), o = { v: 0 };
        gsap.set(bar, { strokeDashoffset: CIRC });
        gsap.to(bar, { strokeDashoffset: CIRC * 0.4, duration: 1.6, ease: "power3.out" });
        gsap.to(o, { v: 60, duration: 1.6, ease: "power3.out", onUpdate: () => (num.textContent = Math.round(o.v)) });
        gsap.fromTo(scope.querySelectorAll(".wk"), { height: 3 }, { height: (i, el) => el.style.getPropertyValue("--h"), duration: 1, ease: "back.out(2)", stagger: 0.06, delay: 0.3 });
      };

      mm.add("(prefers-reduced-motion: reduce)", () => { document.querySelector(".pre")?.remove(); });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* hero intro (paused until the preloader finishes) */
        const intro = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
        intro
          .from(".mark span", { yPercent: 120, stagger: 0.05, duration: 1.3 })
          .from(".h-line > span", { yPercent: 110, duration: 1, stagger: 0.1 }, 0.1)
          .from(".eyebrow, .hero-sub, .hero-cta > *", { opacity: 0, y: 20, stagger: 0.08, duration: 0.7 }, 0.5)
          .from(".hero .phone", { y: 140, rotate: 5, opacity: 0, duration: 1.3 }, 0)
          .from(".chip-f", { scale: 0, opacity: 0, stagger: 0.12, ease: "back.out(2)", duration: 0.7 }, 0.9)
          .add(() => fillStats(document.querySelector(".hero .phone")), 0.8)
          .from(".hero .tri > div, .hero .next, .hero .orange", { opacity: 0, y: 24, stagger: 0.1, duration: 0.6 }, 1);

        /* preloader counter */
        const num = document.querySelector(".pre-n"), c = { v: 0 };
        document.documentElement.style.overflow = "hidden";
        gsap.timeline()
          .to(c, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => (num.textContent = String(Math.round(c.v)).padStart(3, "0")) })
          .to(".pre-n, .pre-l", { y: -40, opacity: 0, duration: 0.35 })
          .to(".pre", { yPercent: -100, duration: 0.9, ease: "power4.inOut" })
          .add(() => { document.documentElement.style.overflow = ""; document.querySelector(".pre").style.display = "none"; })
          .add(() => intro.play(), "-=0.5");

        gsap.to(".chip-f", { y: "+=12", duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.5 });
        gsap.to(".mark", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

        const canHover = matchMedia("(hover: hover)").matches;
        const tx = gsap.quickTo(".hero .phone", "rotationY", { duration: 0.6, ease: "power3" });
        const ty = gsap.quickTo(".hero .phone", "rotationX", { duration: 0.6, ease: "power3" });
        const move = (e) => { tx((e.clientX / innerWidth - 0.5) * 14); ty(-(e.clientY / innerHeight - 0.5) * 10); };
        if (canHover) window.addEventListener("pointermove", move);

        gsap.to(".tk1", { xPercent: -50, ease: "none", duration: 34, repeat: -1 });
        gsap.fromTo(".tk2", { xPercent: -50 }, { xPercent: 0, ease: "none", duration: 40, repeat: -1 });

        /* pinned showcase */
        const small = innerWidth < 860;
        if (small) {
          const k = Math.min(0.8, Math.max(0.5, (innerHeight - 290) / 620));
          gsap.set(".stage", { scale: k, transformOrigin: "top center", marginBottom: -620 * (1 - k) });
        }
        gsap.timeline({
          scrollTrigger: { trigger: ".show", start: "top top", end: small ? "+=2000" : "+=3000", scrub: 0.7, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
          defaults: { ease: "power2.inOut" },
        })
          .to(".s-today", { yPercent: -8, opacity: 0, duration: 1 }, 1)
          .fromTo(".s-tasks", { yPercent: 8, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1 }, 1)
          .to(".copy-0", { opacity: 0, y: -40, duration: 0.8 }, 1)
          .fromTo(".copy-1", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, 1.3)
          .to(".t1 .box", { background: "#10b981", borderColor: "#10b981", duration: 0.4 }, 2.2)
          .to(".t1", { opacity: 0.45, textDecoration: "line-through", duration: 0.4 }, 2.2)
          .to(".s-tasks", { yPercent: -8, opacity: 0, duration: 1 }, 3.2)
          .fromTo(".s-diary", { yPercent: 8, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1 }, 3.2)
          .to(".copy-1", { opacity: 0, y: -40, duration: 0.8 }, 3.2)
          .fromTo(".copy-2", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, 3.5)
          .to(".show", { backgroundColor: "#2a1030", duration: 1.2 }, 3.2)
          .fromTo(".s-diary .petal", { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, stagger: 0.12, ease: "back.out(2)", duration: 1 }, 3.5)
          .to({}, { duration: 1 });
        gsap.to(".petal", { y: "+=14", rotate: "+=12", duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4 });

        /* below the pin: reveals, steps, privacy words, download */
        gsap.utils.toArray(".rv").forEach((el) =>
          gsap.from(el, { y: 56, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } })
        );
        gsap.fromTo(".steps-line i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".steps", start: "top 70%", end: "bottom 60%", scrub: true } });
        gsap.utils.toArray(".step").forEach((el) =>
          ScrollTrigger.create({ trigger: el, start: "top 65%", toggleClass: { targets: el, className: "on" } })
        );
        gsap.fromTo(".w", { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".priv", start: "top 65%", end: "center 45%", scrub: true } });
        gsap.from(".dl-mark", { yPercent: 40, opacity: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".dl", start: "top 70%" } });

        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root }
  );
}
