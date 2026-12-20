"use client";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Navigation() {
  const [open, toggle] = useState(false);
  const [active, set] = useState("home");
  useEffect(() => {
    const track = () =>
      set(
        ["contact", "about", "projects", "home"].find(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
            window.innerHeight * 0.38
        ) || "home"
      );
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <div
      className="links"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <button
        aria-label="Menu"
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={open ? "show" : ""} onClick={() => toggle(false)}>
        {Object.entries({ home: "Trang chủ", projects: "Dự án", about: "Về mình" }).map(
          ([id, name]) => (
            <a key={id} aria-current={active === id ? "location" : undefined} href={"#" + id}>
              {name}
            </a>
          )
        )}
        <Link href="/more">Góc cá nhân</Link>
      </nav>
    </div>
  );
}
export function Sculpture() {
  const [index, set] = useState(0);
  const names = ["Trefoil", "Orbit", "Infinity"];
  return (
    <figure className="piece" aria-label="Bộ sưu tập hình khối 3D">
      <div className="gridpaper" />
      <span className="mark m1">+</span>
      <span className="mark m2">+</span>
      <Image
        key={index}
        priority={index === 0}
        unoptimized
        width={1280}
        height={1280}
        alt={"Khối 3D " + names[index]}
        src={"/form-" + index + ".webp"}
      />
      <figcaption>
        <span aria-live="polite">
          FIG. 0{index + 1} <i /> {names[index]}
        </span>
        <div>
          <button aria-label="Khối trước" onClick={() => set((index + 2) % 3)}>
            <ArrowLeft size={17} />
          </button>
          <button aria-label="Khối tiếp theo" onClick={() => set((index + 1) % 3)}>
            <ArrowRight size={17} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
