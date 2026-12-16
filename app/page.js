"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import DownloadSheet from "@/components/DownloadSheet";
import { releases, site } from "@/content";
import { Phone, TodayScreen, TasksScreen, DiaryScreen } from "@/components/Screens";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

const REPO = site.repo;
const CIRC = 2 * Math.PI * 44;
const CHIPS = ["Gym at 6", "Finish project report", "Call mum", "Write in your diary", "Buy oat milk", "3 day streak", "Book dentist", "Water the plants"];

export default function Home() {
  const root = useRef(null);
  const tl = useRef(null);
  const pinFix = useRef(null);
  const [open, setOpen] = useState(false);

  // Push the whole page back and slide the download sheet in
  const toggle = (to) => {
    const page = document.querySelector(".page");
    const sheet = document.querySelector(".sheet");
    if (to) {
      if (tl.current) return;
      const y = window.scrollY, vh = window.innerHeight;
      const pinned = document.querySelector(".show");
      if (pinned && getComputedStyle(pinned).position === "fixed") {
        pinFix.current = { el: pinned, css: pinned.style.cssText };
        pinned.style.position = "absolute";
        pinned.style.top = y + "px";
      }
      document.documentElement.style.overflow = "hidden";
      setOpen(true);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(page, {
        transformOrigin: `50% ${y + vh / 2}px`,
        transformPerspective: 1400,
        clipPath: `inset(${y}px 0px calc(100% - ${y + vh}px) 0px round var(--r))`,
        "--r": "0px",
      });
      tl.current = gsap
        .timeline({
          defaults: { ease: "power3.inOut", duration: 0.9 },
          onReverseComplete: () => {
            gsap.set(page, { clearProps: "all" });
            gsap.set(sheet, { clearProps: "all" });
            document.documentElement.style.overflow = "";
            if (pinFix.current) { pinFix.current.el.style.cssText = pinFix.current.css; pinFix.current = null; }
            tl.current = null;
            setOpen(false);
            ScrollTrigger.refresh();
          },
        })
        .to(page, { scale: reduce ? 1 : 0.84, rotationX: reduce ? 0 : 5, y: reduce ? 0 : -20, "--r": "36px", filter: "brightness(0.5)" }, 0)
        .to(".top", { autoAlpha: 0, duration: 0.3 }, 0)
        .fromTo(sheet, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8 }, 0.15)
        .from(".sheet .opt, .sheet-in > h2, .sheet-sub, .prev-h, .prev li, .none", { y: 36, opacity: 0, stagger: 0.07, duration: 0.7, ease: "power3.out" }, 0.6);
      if (reduce) tl.current.timeScale(20);
      setTimeout(() => document.querySelector(".sheet .x")?.focus(), 700);
    } else if (tl.current) {
      tl.current.timeScale(reduce_(1.4)).reverse();
    }
  };
  const reduce_ = (n) => (matchMedia("(prefers-reduced-motion: reduce)").matches ? 20 : n);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && tl.current && toggle(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Ring + bars fill (used by every stats card)
      const fillStats = (scope, delay = 0) => {
        const bar = scope.querySelector(".ring .bar");
        const num = scope.querySelector(".count");
        const o = { v: 0 };
        gsap.set(bar, { strokeDasharray: CIRC, strokeDashoffset: CIRC });
        gsap.to(bar, { strokeDashoffset: CIRC * 0.4, duration: 1.6, ease: "power3.out", delay });
        gsap.to(o, { v: 60, duration: 1.6, ease: "power3.out", delay, onUpdate: () => (num.textContent = Math.round(o.v)) });
        gsap.fromTo(scope.querySelectorAll(".wk"), { height: 3 }, { height: (i, el) => el.style.getPropertyValue("--h"), duration: 1, ease: "back.out(2)", stagger: 0.06, delay: delay + 0.3 });
      };

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { motion } = ctx.conditions;
          document.querySelectorAll(".ring .bar").forEach((b) => (b.style.strokeDasharray = CIRC));
          document.querySelectorAll(".ring .bar").forEach((b) => (b.style.strokeDashoffset = CIRC * 0.4));
          if (!motion) return;

          /* 1. Hero: one orchestrated entrance */
          const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
          tl.from(".h-line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
            .from(".hero-sub, .hero-cta > *", { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 }, "-=0.6")
            .from(".hero .phone", { y: 120, rotate: 6, opacity: 0, duration: 1.3 }, 0.2)
            .add(() => fillStats(document.querySelector(".hero .phone")), 0.9)
            .from(".hero .tri > div, .hero .next, .hero .orange", { opacity: 0, y: 24, stagger: 0.1, duration: 0.7 }, 1.1);

          // pointer tilt on hero phone
          const tx = gsap.quickTo(".hero .phone", "rotationY", { duration: 0.6, ease: "power3" });
          const ty = gsap.quickTo(".hero .phone", "rotationX", { duration: 0.6, ease: "power3" });
          const canHover = matchMedia("(hover: hover)").matches;
          const move = (e) => {
            tx(((e.clientX / innerWidth) - 0.5) * 14);
            ty(-((e.clientY / innerHeight) - 0.5) * 10);
          };
          if (canHover) window.addEventListener("pointermove", move);

          /* 2. Marquee of tasks */
          gsap.to(".track-in", { xPercent: -50, ease: "none", duration: 32, repeat: -1 });

          /* 3. Pinned showcase: Today -> Tasks -> Diary */
          // fit the showcase phone to small screens
          const small = innerWidth < 860;
          if (small) {
            const k = Math.min(0.8, Math.max(0.5, (innerHeight - 290) / 620));
            gsap.set(".stage", { scale: k, transformOrigin: "top center", marginBottom: -620 * (1 - k) });
          }
          const show = gsap.timeline({
            scrollTrigger: { trigger: ".show", start: "top top", end: small ? "+=2000" : "+=3000", invalidateOnRefresh: true, scrub: 0.7, pin: true, anticipatePin: 1 },
            defaults: { ease: "power2.inOut" },
          });
          show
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
            .to(".show", { backgroundColor: "#FFE4EE", duration: 1.2 }, 3.2)
            .fromTo(".s-diary .petal", { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, stagger: 0.12, ease: "back.out(2)", duration: 1 }, 3.5)
            .to({}, { duration: 1 });
          gsap.to(".petal", { y: "+=14", rotate: "+=12", duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4 });

          /* 4. Download: big wordmark rises, button pulses on hover */
          gsap.from(".dl-mark", { yPercent: 40, opacity: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: ".dl", start: "top 70%" } });
          gsap.from(".dl-in > *:not(.dl-mark)", { opacity: 0, y: 24, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: ".dl", start: "top 60%" } });

          return () => window.removeEventListener("pointermove", move);
        }
      );
    },
    { scope: root }
  );

  return (
    <main ref={root}>
      <div className="bg" />
      <header className="top">
        <a className="logo" href="#">DoDot<span>.</span></a>
        <button className="btn dark-btn" onClick={() => toggle(true)}>Download</button>
      </header>

      <div className="page" data-open={open} onClickCapture={(e) => { if (tl.current) { e.preventDefault(); e.stopPropagation(); toggle(false); } }}>
      <section className="hero">
        <div className="hero-l">
          <h1>
            <span className="h-line"><span>Get today done.</span></span>
            <span className="h-line"><span>Keep the rest</span></span>
            <span className="h-line"><span className="pink">private.</span></span>
          </h1>
          <p className="hero-sub">DoDot puts your tasks, daily streak and a PIN-locked diary in one calm Android app.</p>
          <div className="hero-cta">
            <button className="btn orange-btn" onClick={() => toggle(true)}>Download DoDot</button>
            <a className="btn ghost" href={REPO}>View on GitHub</a>
          </div>
        </div>
        <Phone className="tilt"><TodayScreen /></Phone>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="track-in">
          {[...CHIPS, ...CHIPS].map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </div>

      <section className="show">
        <div className="show-copy">
          <div className="copy copy-0"><h2>See your day at a glance.</h2><p>A progress ring, your week at a glance and what's up next. Open the app and you know where you stand.</p></div>
          <div className="copy copy-1"><h2>Add a task in one line.</h2><p>Type it, pick Low, Normal or High, tap Add. Filter by Open, Done or All, and watch the ring fill as you finish.</p></div>
          <div className="copy copy-2"><h2>A diary only you can open.</h2><p>Lock it with a PIN of 6+ digits or a password of 8+ characters. No lock, no peeking.</p></div>
        </div>
        <Phone className="stage">
          <div className="layer s-today"><TodayScreen /></div>
          <div className="layer s-tasks"><TasksScreen /></div>
          <div className="layer s-diary"><DiaryScreen /></div>
        </Phone>
      </section>

      <section className="dl">
        <div className="dl-in">
          <div className="dl-mark">DoDot.</div>
          <p>Free for Android. Download the APK, open it, and start your first day.</p>
          <button className="btn orange-btn big" onClick={() => toggle(true)}>{`Download DoDot v${releases[0].version}`}</button>
          <a className="src" href={REPO}>Source code on GitHub</a>
        </div>
      </section>
      </div>
      <DownloadSheet releases={releases} onClose={() => toggle(false)} />
    </main>
  );
}
