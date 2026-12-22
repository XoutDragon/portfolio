"use client";

import { WindowWrapper } from "@/components/desktop/window-wrapper";
import Image from "next/image";

export const DesktopNote = ({ onClose }: { onClose: () => void }) => {
  return (
    <WindowWrapper
      className="bg-[#FFFF88]"
      onClose={onClose}
      mainTitleContent={
        <h1 className="h-full font-bold text-center items-center flex">
          Welcome!
        </h1>
      }
      mainContent={
        <div className="p-2">
          <p>
            Hi! My name is Jason Wang and this is my porfolio. <br />
            <br />
            This portfolio simiulates a MacOS shell. <br />
            You can began exploring by clicking on any other applets in the dock
            below.
            <br />
            <br />
            <span className="font-semibold">Here is a quick guide:</span>
          </p>
          <ul className="flex gap-x-2">
            <Image
              src="/finder.png"
              width={30}
              height={30}
              alt={"MacOS Finder Icon"}
            />
            <div className="flex items-center">
              Click this to see my projects.
            </div>
          </ul>
          <ul className="flex gap-x-2">
            <Image
              src="/launchpad.png"
              width={30}
              height={30}
              alt={"MacOS Launchpad Icon"}
            />
            <div className="flex items-center">
              Click this to see what skills and technology I&apos;ve learned.
            </div>
          </ul>
          <ul className="flex gap-x-2">
            <Image
              src="/imessage.png"
              width={30}
              height={30}
              alt={"MacOS IMessage Icon"}
            />
            <div className="flex items-center">Click here to message me.</div>
          </ul>
          <ul className="flex gap-x-2">
            <Image
              src="/notes.png"
              width={30}
              height={30}
              alt={"MacOS Notes Icon"}
            />
            <div className="flex items-center">
              Click here to learn more about me.
            </div>
          </ul>
          <ul>The rest of the apps are social links and my resume.</ul>
          <br />
          Thanks for visiting!
        </div>
      }
    />
  );
};
