"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { faqs } from "@/content";

export default function Faq() {
  const [cur, setCur] = useState(-1);
  const refs = useRef([]);
  const go = (i) => {
    if (cur > -1) gsap.to(refs.current[cur], { height: 0, duration: 0.5, ease: "power3.inOut" });
    if (cur !== i) { gsap.to(refs.current[i], { height: "auto", duration: 0.6, ease: "power3.out" }); setCur(i); }
    else setCur(-1);
  };
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div key={i} className={`fq rv ${cur === i ? "open" : ""}`}>
          <button onClick={() => go(i)} aria-expanded={cur === i}>
            <span className="n">0{i + 1}</span>{f.q}<span className="pl">+</span>
          </button>
          <div className="fa" ref={(el) => (refs.current[i] = el)}><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  );
}
