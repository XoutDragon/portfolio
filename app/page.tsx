"use client";
import Image from "next/image";

import { usePortfolioStore } from "@/hooks/use-portfolio-store";
import { useIsMobile } from "@/hooks/use-is-mobile";

import { MobileTopbar, DesktopTopbar } from "@/components/ui/topbar";
import { LockScreen } from "@/components/desktop/lock-screen";
import { AboutWindow } from "@/components/desktop/about";
import { LaunchpadWindow } from "@/components/desktop/skill";
import { ContactWindow } from "@/components/desktop/contact";
import { ProjectsWindow } from "@/components/desktop/project";

import { Apps } from "@/components/mobile/apps";

import { AnimatePresence } from "motion/react";
import { MobileDock, DesktopDock } from "@/components/ui/dock";

export default function Home() {
  const isMobile = useIsMobile();

  if (isMobile === null) return null;
  return isMobile ? <MobileView /> : <DesktopView />;
}

const MobileView = () => {
  return (
    <div className="relative text-white h-svh p-3">
      <div className="fixed inset-0 -z-10">
        <Image
          src="/mobile-wallpaper.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={100}
        />
      </div>
      <MobileTopbar />
      {/* <Apps /> */}
      <MobileDock />
    </div>
  );
};

const DesktopView = () => {
  const { unlocked, setUnlocked, openApp, setOpenApp } = usePortfolioStore();

  return (
    <div className="relative h-screen">
      <div className="fixed inset-0 -z-10">
        <Image
          src="/mac_tahoe_wallpaper.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={100}
        />
      </div>

      <DesktopTopbar openApp={openApp} unlocked={unlocked} />
      <div className="relative h-screen overflow-hidden">
        <LockScreen onUnlocked={setUnlocked} />
        <AnimatePresence>
          {openApp === "projects" && (
            <ProjectsWindow onClose={() => setOpenApp(null)} />
          )}
          {openApp === "skills" && (
            <LaunchpadWindow onClose={() => setOpenApp(null)} />
          )}
          {openApp === "contact" && (
            <ContactWindow key="contact" onClose={() => setOpenApp(null)} />
          )}
          {openApp === "about" && (
            <AboutWindow key="about" onClose={() => setOpenApp(null)} />
          )}
          {openApp === "resume" && (
            <div className="w-full h-full flex items-center justify-center p-4 z-40">
              <iframe
                src="/Jason Wang - Resume.pdf"
                allowFullScreen
                height="90%"
                width="90%"
              />
            </div>
          )}
        </AnimatePresence>
      </div>
      <DesktopDock />
    </div>
  );
};
