import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/personal";

function SystemMap() { const nodes=["Web Platform","Backend API","Mobile App","Database","Cloud","AI Research","CPU","GPU","FPGA"]; return <div className="system-map" aria-label="Connected software and research system diagram"><div className="map-core"><span>SN / SYSTEMS</span><strong>BUILD + RESEARCH</strong></div>{nodes.map((n,i)=><div className={`map-node node-${i+1}`} key={n}>{n}</div>)}<svg aria-hidden="true" viewBox="0 0 600 470"><path d="M300 235L110 105M300 235L300 60M300 235L495 105M300 235L90 260M300 235L510 260M300 235L120 405M300 235L300 420M300 235L485 405"/><circle cx="300" cy="235" r="88"/></svg></div> }

export default function Hero(){ const secondary=[["CV",personalInfo.cvUrl],["Google Scholar",personalInfo.scholar],["GitHub",personalInfo.github],["LinkedIn",personalInfo.linkedin]].filter(([,url])=>url); return <section id="home" className="hero section-shell">
  <div className="hero-copy"><p className="eyebrow"><span/> Full-stack software engineer · PhD candidate</p><h1>I build complete digital systems and research <em>secure autonomous technologies.</em></h1><p className="hero-description">From multi-tenant business platforms and mobile attendance systems to secure decision-making architectures for autonomous vehicles, I transform complex requirements into reliable software.</p>
  <div className="hero-actions"><a className="button" href="#projects">View projects <FiArrowDownRight/></a><a className="text-link" href="#research">Explore research <FiArrowUpRight/></a></div>
  <div className="secondary-links">{secondary.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer">{label}<FiArrowUpRight/></a>)}</div>
  <div className="availability"><span/><p>Available for software engineering, research collaboration and selected projects.</p></div><p className="location"><FiMapPin/> {personalInfo.location}</p></div><SystemMap/>
  </section> }
