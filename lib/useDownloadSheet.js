"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Push-back + blur download window. Returns state, toggle and props for the page wrapper. */
export function useDownloadSheet() {
  const tl = useRef(null);
  const pinFix = useRef(null);
  const [open, setOpen] = useState(false);

  const toggle = (to) => {
    const page = document.querySelector(".page");
    const sheet = document.querySelector(".sheet");
    const kids = ".sheet .opt, .sheet-in > h2, .sheet-sub, .prev-h, .prev li, .none";
    if (to) {
      if (tl.current) return;
      const y = window.scrollY, vh = window.innerHeight, rm = reduced();
      const pinned = document.querySelector(".show");
      if (pinned && getComputedStyle(pinned).position === "fixed") {
        pinFix.current = { el: pinned, css: pinned.style.cssText };
        pinned.style.position = "absolute";
        pinned.style.top = y + "px";
      }
      document.documentElement.style.overflow = "hidden";
      setOpen(true);
      gsap.set(page, {
        transformOrigin: `50% ${y + vh / 2}px`, transformPerspective: 1400,
        clipPath: `inset(${y}px 0px calc(100% - ${y + vh}px) 0px round var(--r))`, "--r": "0px",
      });
      tl.current = gsap
        .timeline({
          defaults: { ease: "power3.inOut", duration: 0.9 },
          onReverseComplete: () => {
            // reset EVERYTHING the open animation touched, so the next open starts clean
            gsap.set([page, sheet, ".top", ".veil", kids], { clearProps: "all" });
            document.documentElement.style.overflow = "";
            if (pinFix.current) { pinFix.current.el.style.cssText = pinFix.current.css; pinFix.current = null; }
            tl.current.kill();
            tl.current = null;
            setOpen(false);
            ScrollTrigger.refresh();
          },
        })
        .to(page, { scale: rm ? 1 : 0.84, rotationX: rm ? 0 : 5, y: rm ? 0 : -20, "--r": "36px", filter: "brightness(0.5)" }, 0)
        .to(".top", { autoAlpha: 0, duration: 0.3 }, 0)
        .to(".veil", { autoAlpha: 1, duration: 0.6 }, 0)
        .fromTo(sheet, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8 }, 0.15)
        .fromTo(kids, { y: 36, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.7, ease: "power3.out" }, 0.6);
      if (rm) tl.current.timeScale(20);
      setTimeout(() => document.querySelector(".sheet .x")?.focus(), 700);
    } else if (tl.current) {
      tl.current.timeScale(reduced() ? 20 : 1.4).reverse();
    }
  };

  useEffect(() => {
    const k = (e) => e.key === "Escape" && tl.current && toggle(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);


  const pageProps = {
    "data-open": open,
    onClickCapture: (e) => { if (tl.current) { e.preventDefault(); e.stopPropagation(); toggle(false); } },
  };
  return { open, toggle, pageProps };
}
