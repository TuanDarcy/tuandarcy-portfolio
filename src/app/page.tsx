import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Github,
  MapPin,
  Instagram,
  Facebook,
  Mail,
  Zap,
} from "lucide-react";
import { Navigation, Sculpture } from "./controls";
import { projects, socials, site, email, description } from "@/lib/profile";

export const metadata = site ? { alternates: { canonical: "/" } } : {};
const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site,
  inLanguage: "vi",
  mainEntity: {
    "@type": "Person",
    name: "Tuấn Darcy",
    alternateName: ["Tuan Darcy", "TuanDarcy"],
    url: site,
    jobTitle: "Full-stack Developer",
    description,
    sameAs: Object.values(socials),
    knowsAbout: ["TypeScript", "React", "Python", "MediaPipe"],
  },
  hasPart: projects.map((p) => ({
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.summary,
    codeRepository: p.url,
  })),
};

function Cover({ id }: { id: number }) {
  return (
    <div aria-hidden="true" className={"cover art" + id}>
      {id === 0 ? (
        <div className="holo">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ transform: "rotate(" + i * 6 + "deg) translateY(-16%)" }} />
          ))}
        </div>
      ) : id === 1 ? (
        <div className="bolt">
          <Zap fill="currentColor" strokeWidth={1} />
          <b>TopUpFast</b>
        </div>
      ) : (
        <div className="wave">
          {Array.from({ length: 42 }, (_, i) => (
            <i
              key={i}
              style={{ transform: "rotate(" + i * 3 + "deg) scaleX(" + (1 - i * 0.016) + ")" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="folio" id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <div className="shell">
        <header>
          <a className="logo" href="#home" aria-label="Tuấn Darcy">
            TD<em>.</em>
          </a>
          <Navigation />
          <a className="contactBtn" href="#contact">
            Liên hệ <ArrowUpRight size={17} />
          </a>
        </header>
        <main>
          <section className="hero">
            <div className="intro">
              <div className="eyebrow">
                <i /> Full-stack Developer
              </div>
              <h1>
                Tuấn Darcy<em>.</em>
              </h1>
              <p>
                Mình là lập trình viên full-stack tại Việt Nam. Mình xây dựng ứng dụng web, công cụ
                tự động hóa và thử nghiệm với AI.
              </p>
              <div className="actions">
                <a className="primary" href="#projects">
                  Xem dự án <ArrowDown size={18} />
                </a>
                <a className="secondary" href={socials.GitHub}>
                  <Github size={18} /> GitHub <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="details">
                <MapPin size={16} /> Việt Nam <span />{" "}
                <a href={socials.Facebook} aria-label="Facebook">
                  <Facebook />
                </a>
                <a href={socials.Instagram} aria-label="Instagram">
                  <Instagram />
                </a>
                <a href={"mailto:" + email} aria-label="Email">
                  <Mail />
                </a>
              </div>
            </div>
            <Sculpture />
          </section>
          <section id="projects" className="chapter">
            <div className="heading">
              <h2>
                Dự án nổi bật<em>.</em>
              </h2>
              <a href={socials.GitHub + "?tab=repositories"}>
                Tất cả dự án <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="works">
              {projects.map((p, id) => (
                <a href={p.url} key={p.name}>
                  <Cover id={id} />
                  <h3>
                    {p.name}
                    <ArrowUpRight />
                  </h3>
                  <small>{p.tech}</small>
                  <p>{p.summary}</p>
                </a>
              ))}
            </div>
          </section>
          <section id="about" className="chapter bio">
            <h2>
              Về mình<em>.</em>
            </h2>
            <div>
              <p>
                Mình là Tuấn Darcy, trên GitHub mình dùng tên{" "}
                <a href={socials.GitHub}>@TuanDarcy</a>. Mình dùng React và TypeScript để làm giao
                diện, Python để viết bot và thử nghiệm thị giác máy tính.
              </p>
              <p>
                Ngoài giờ lập trình, mình thích chụp ảnh, nghe nhạc và đọc sách. Mình đã lưu lại vài
                khoảnh khắc ở Đà Lạt trong góc cá nhân.
              </p>
              <Link href="/more">
                Ghé góc cá nhân <ArrowUpRight size={18} />
              </Link>
            </div>
          </section>
        </main>
        <footer id="contact" className="chapter">
          <h2>
            Liên hệ<em>.</em>
          </h2>
          <a className="email" href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
          <div className="bottom">
            {Object.entries(socials).map(([name, url]) => (
              <a key={name} href={url}>
                {name}
              </a>
            ))}
            <a href="#home" aria-label="Lên đầu trang">
              <ArrowUp />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
