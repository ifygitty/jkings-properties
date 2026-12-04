"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function InitialLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const startExit = () => {
      if (reducedMotion) {
        setVisible(false);
        return;
      }
      setLeaving(true);
      window.setTimeout(() => setVisible(false), 420);
    };
    const timer = window.setTimeout(startExit, reducedMotion ? 180 : 1_950);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading J-KINGS Properties"
      className={`initial-loader${leaving ? " is-leaving" : ""}${videoFailed ? " has-failed" : ""}`}
      role="status"
    >
      <div className="loader-mark">
        <video
          aria-hidden="true"
          autoPlay
          className="loader-video"
          muted
          onError={() => setVideoFailed(true)}
          playsInline
          preload="auto"
          src="/assets/mainloader.mp4"
        />
        <Image
          alt=""
          className="loader-logo"
          fill
          sizes="190px"
          src="/assets/jkplogo.png"
        />
      </div>
      <span className="loader-caption">J-KINGS Properties</span>
    </div>
  );
}
