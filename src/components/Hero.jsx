import React from "react";
import "../css/Hero.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaGoogleScholar } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiInstagramFill } from "react-icons/ri";
import { TbBrandOpenai } from "react-icons/tb";
import { ArrowUpRight, Camera, Sparkles } from "lucide-react";
import { useLanguage } from "../i18n/useLanguage";

const descriptionIcons = {
  openai: TbBrandOpenai,
  sparkles: Sparkles,
  camera: Camera,
};

const socialIcons = {
  email: MdEmail,
  github: FaGithub,
  scholar: FaGoogleScholar,
  linkedin: FaLinkedin,
  instagram: RiInstagramFill,
};

export default function Hero() {
  const { t } = useLanguage();
  const hero = t.hero;

  return (
    <div className="hero-grid">
      <div className="hero-left">
        <div className="portrait-frame">
          <img className="polar" src={import.meta.env.BASE_URL + "gu/0.webp"} alt="" />
          <img src={hero.photo} alt={hero.name} className="profile-pic" draggable={false} fetchPriority="high" />
        </div>
        <div className="hero-meta">
          <span className="edition">PERSONAL PORTFOLIO</span>
          <div className="meta-name">{hero.name}</div>
          <div className="meta-latin">{hero.latin}</div>
          <div className="meta-role">{hero.title}</div>
          <div className="meta-status"><span className="status-dot" aria-hidden="true" />{hero.status}</div>
          <div className="meta-description">
            {hero.descriptions.map((item) => {
              const Icon = descriptionIcons[item.icon];
              return (
                <div className="meta-description-row" key={item.text}>
                  {Icon && <Icon aria-hidden="true" />}
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
          <div className="meta-link">
            {hero.primaryLinks.map((link) => (
              <a className="meta-linkitem" href={link.url} key={link.label}>
                {link.label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="contact-small">
            {hero.socialLinks.map((item) => {
              const Icon = socialIcons[item.icon];
              return (
                <a key={item.label} aria-label={item.label} title={item.label} href={item.url} target="_blank" rel="noreferrer" className="icon-link">
                  {Icon && <Icon />}
                </a>
              );
            })}
          </div>
          <div className="small-text">{t.ui.lastUpdated}: {import.meta.env.VITE_BUILD_DATE}</div>
        </div>
      </div>
    </div>
  );
}