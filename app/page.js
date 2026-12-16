"use client";
import { useRef } from "react";
import { releases, site, steps, nav, marquee, features, privacy } from "@/content";
import { useDownloadSheet } from "@/lib/useDownloadSheet";
import { useSiteAnimations } from "@/lib/useSiteAnimations";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Showcase from "@/components/Showcase";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import Privacy from "@/components/Privacy";
import Section from "@/components/Section";
import Faq from "@/components/Faq";
import DownloadCta from "@/components/DownloadCta";
import Footer from "@/components/Footer";
import DownloadSheet from "@/components/DownloadSheet";

export default function Home() {
  const root = useRef(null);
  const sheet = useDownloadSheet();
  useSiteAnimations(root);
  const download = () => sheet.toggle(true);

  return (
    <main ref={root}>
      <Preloader />
      <div className="bg" />
      <Nav links={nav} onDownload={download} />
      <div className="page" {...sheet.pageProps}>
        <Hero repo={site.repo} onDownload={download} />
        <Marquee rows={[{ items: marquee.tasks, className: "tk1" }, { items: marquee.tools, className: "tk2", repeat: 4 }]} />
        <Showcase />
        <Features items={features} />
        <Steps items={steps} />
        <Privacy {...privacy} />
        <Section id="faq" kicker="FAQ" title="Questions, answered."><Faq /></Section>
        <DownloadCta version={releases[0].version} onDownload={download} />
        <Footer repo={site.repo} />
      </div>
      <div className="veil" />
      <DownloadSheet releases={releases} onClose={() => sheet.toggle(false)} />
    </main>
  );
}
