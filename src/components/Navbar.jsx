import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, CalendarDays, GraduationCap, Users, Bot, Info } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/events" },
  { label: "Achievements", to: "/achievements" },
  { label: "Insights", to: "/insights" },
  { label: "Blogs", to: "/blogs" },
  { label: "Team", to: "/team" },
];

const MORE_LINKS = [
  { label: "Calendar", desc: "Academic Year 2026–2027", to: "/calendar", icon: CalendarDays },
  { label: "Winter & Summer Schools", desc: "2026 ACM India Scholars", to: "/schools", icon: GraduationCap },
  { label: "Alumni", desc: "Where Our Alumni Are Today", to: "/alumni", icon: Users },
  { label: "ACM Chatbot", desc: "Ask Anything About RSCOE ACM", to: "/chatbot", icon: Bot },
  { label: "About ACM", desc: "Chapter Mission & History", to: "/#about", icon: Info },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const moreRef = useRef(null);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
    setMobileMoreOpen(false);
  }, [location]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleHashLink = (e, to) => {
    if (to.startsWith("/#") && location.pathname === "/") {
      e.preventDefault();

      document
        .getElementById(to.slice(2))
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isActiveLink = (link) => {
    if (link.to === "/")
      return location.pathname === "/" && !location.hash;

    if (link.to.startsWith("/#")) {
      return (
        location.pathname === "/" &&
        location.hash === link.to.replace("/", "")
      );
    }

    return location.pathname === link.to;
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled
          ? "rgba(3,7,18,0.82)"
          : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,.08)"
          : "1px solid transparent",
        transition: ".35s",
      }}
    >
      <div
        className="nav-inner"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          height: "72px",
          padding: "0 30px",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
        }}
      >
        {/* Logo */}

        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            textDecoration: "none",
          }}
        >
          {logoError ? (
            <span
              style={{
                color: "#38bdf8",
                fontFamily: "Orbitron",
                fontWeight: 900,
              }}
            >
              ACM
            </span>
          ) : (
            <img
              src="/Images/acmrscoelogo.png"
              alt="logo"
              onError={() => setLogoError(true)}
              style={{
                width: 38,
                filter: "drop-shadow(0 0 8px #38bdf8)",
              }}
            />
          )}

          <div>
            <div
              style={{
                color: "#fff",
                fontFamily: "Orbitron",
                fontSize: ".72rem",
                letterSpacing: ".25em",
              }}
            >
              RSCOE
            </div>

            <div
              style={{
                color: "#38bdf8",
                fontSize: ".58rem",
                letterSpacing: ".35em",
                textTransform: "uppercase",
              }}
            >
              Student Chapter
            </div>
          </div>
        </Link>

        {/* Desktop */}

        <ul className="nav-desktop-links">
          {NAV_LINKS.map((link) => {
            const active = isActiveLink(link);

            return (
              <li key={link.label}>
                <Link
                  to={link.to}
                  onClick={(e) => handleHashLink(e, link.to)}
                  className={`nav-link ${active ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}

          {/* More Dropdown */}
          <li ref={moreRef} style={{ position: "relative" }}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`nav-link nav-more-btn ${
                MORE_LINKS.some((m) => isActiveLink(m)) ? "active" : ""
              }`}
            >
              <span>More</span>
              <ChevronDown
                size={13}
                style={{
                  transform: moreOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="nav-more-menu"
                >
                  {MORE_LINKS.map((item) => {
                    const Icon = item.icon;
                    const active = isActiveLink(item);
                    return (
                      <Link
                        key={item.label}
                        to={item.to}
                        role="menuitem"
                        onClick={(e) => {
                          handleHashLink(e, item.to);
                          setMoreOpen(false);
                        }}
                        className={`nav-more-item ${active ? "is-active" : ""}`}
                      >
                        <div className="nav-more-icon">
                          <Icon size={15} />
                        </div>
                        <div>
                          <div className="nav-more-title">{item.label}</div>
                          <div className="nav-more-desc">{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* Right side: Join CTA + Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' }}>
          {/* Join CTA — hidden on mobile */}
          <Link
            to="/apply"
            className="nav-join-btn"
          >
            <span style={{ fontSize: '0.8rem' }}>🚀</span>
            Join ACM RSCOE
          </Link>

          {/* Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {[1, 2, 3].map((i) => (
              <span key={i} />
            ))}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              overflowY: "auto",
              maxHeight: "calc(100dvh - 72px)",
              background: "#050b18",
              borderBottom: "1px solid rgba(56,189,248,0.18)",
            }}
          >
            <ul className="mobile-menu">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link);

                return (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={(e) => handleHashLink(e, link.to)}
                      className={`mobile-link ${active ? "active" : ""
                        }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}

              {/* Mobile More Accordion */}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileMoreOpen((v) => !v)}
                  className="mobile-link"
                  style={{
                    width: "100%",
                    background: "none",
                    borderTop: "none",
                    borderLeft: "none",
                    borderRight: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                  }}
                >
                  <span>More</span>
                  <ChevronDown
                    size={15}
                    style={{
                      transform: mobileMoreOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </button>
                {mobileMoreOpen && (
                  <div style={{ paddingLeft: "14px", display: "flex", flexDirection: "column" }}>
                    {MORE_LINKS.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={(e) => handleHashLink(e, item.to)}
                        className={`mobile-link ${isActiveLink(item) ? "active" : ""}`}
                        style={{ fontSize: "0.7rem", padding: "11px 0" }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>

              <li style={{ paddingTop: "12px" }}>
                <Link
                  to="/apply"
                  className="nav-join-btn"
                  style={{ display: "inline-flex", width: "100%", justifyContent: "center", padding: "10px 16px" }}
                >
                  <span style={{ fontSize: '0.8rem' }}>🚀</span>
                  Join ACM RSCOE
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`

.nav-desktop-links{
display:flex;
gap:26px;
list-style:none;
margin:0;
padding:0;
align-items:center;
}

.nav-link{

position:relative;
text-decoration:none;
font-family:Orbitron,sans-serif;
font-size:.68rem;
font-weight:700;
letter-spacing:.22em;
text-transform:uppercase;

color:rgba(255,255,255,.65);

transition:.35s;

padding:8px 0;

}

/* Hover */

.nav-link:hover{

color:#fff;

transform:translateY(-2px);

text-shadow:0 0 12px rgba(56,189,248,.45);

}

/* Underline */

.nav-link::after{

content:"";

position:absolute;

left:50%;

bottom:-3px;

width:0;

height:2px;

background:linear-gradient(90deg,#38bdf8,#60a5fa);

transform:translateX(-50%);

transition:.35s;

border-radius:999px;

box-shadow:0 0 15px #38bdf8;

}

.nav-link:hover::after{

width:100%;

}

/* Active */

.nav-link.active{

color:#fff;

}

.nav-link.active::after{

width:100%;

}

.nav-more-btn{
background:none;
border:none;
cursor:pointer;
display:inline-flex;
align-items:center;
gap:5px;
}

.nav-more-menu{
position:absolute;
top:calc(100% + 14px);
right:0;
width:270px;
padding:10px;
border-radius:16px;
background:rgba(255,255,255,0.97);
border:1px solid rgba(56,189,248,0.4);
box-shadow:0 22px 50px rgba(3,7,18,0.6), 0 0 24px rgba(56,189,248,0.2);
display:flex;
flex-direction:column;
gap:4px;
z-index:1200;
}

.nav-more-item{
display:flex;
align-items:center;
gap:11px;
padding:10px 12px;
border-radius:12px;
text-decoration:none;
color:#0f172a;
transition:all 0.2s ease;
}

.nav-more-item:hover,
.nav-more-item.is-active{
background:#e0f2fe;
}

.nav-more-icon{
width:32px;
height:32px;
border-radius:9px;
background:#f1f5f9;
border:1px solid #cbd5e1;
color:#0284c7;
display:flex;
align-items:center;
justify-content:center;
flex-shrink:0;
}

.nav-more-item:hover .nav-more-icon,
.nav-more-item.is-active .nav-more-icon{
background:#0284c7;
border-color:#0284c7;
color:#ffffff;
}

.nav-more-title{
font-family:Orbitron,sans-serif;
font-size:0.68rem;
font-weight:800;
letter-spacing:0.06em;
color:#0f172a;
}

.nav-more-desc{
font-family:Inter,sans-serif;
font-size:0.68rem;
color:#475569;
margin-top:2px;
}

.mobile-menu{

display:flex;

flex-direction:column;

padding:15px 24px;

list-style:none;

margin:0;

}

.mobile-link{

display:block;

padding:15px 0;

text-decoration:none;

font-family:Orbitron;

letter-spacing:.18em;

font-size:.75rem;

color:rgba(255,255,255,.75);

transition:.3s;

border-bottom:1px solid rgba(255,255,255,.06);

}

.mobile-link:hover{

color:#38bdf8;

padding-left:8px;

}

.mobile-link.active{

color:#38bdf8;

}

.nav-hamburger{

display:none;

background:none;

border:none;

cursor:pointer;

flex-direction:column;

gap:5px;

}

.nav-hamburger span{

width:24px;

height:2px;

background:white;

border-radius:99px;

}

@media(max-width:900px){

.nav-inner{
display:flex !important;
justify-content:space-between !important;
padding:0 16px !important;
height:64px !important;
}

.nav-desktop-links{
display:none;
}

.nav-hamburger{
display:flex;
}

.nav-inner .nav-join-btn{
display:none;
}

}

@media(min-width:901px){

.nav-hamburger{
display:none;
}

}

.nav-join-btn{
display:inline-flex;
align-items:center;
gap:6px;
padding:7px 16px;
border-radius:999px;
background:linear-gradient(135deg,rgba(56,189,248,0.12),rgba(167,139,250,0.1));
border:1px solid rgba(56,189,248,0.35);
color:#fff;
font-family:Orbitron,sans-serif;
font-size:0.58rem;
font-weight:700;
letter-spacing:0.15em;
text-transform:uppercase;
text-decoration:none;
transition:all 0.3s ease;
white-space:nowrap;
backdrop-filter:blur(8px);
-webkit-backdrop-filter:blur(8px);
}

@media(max-width:900px){
.nav-inner .nav-join-btn{
display:none;
}
}

.nav-join-btn:hover{
background:linear-gradient(135deg,rgba(56,189,248,0.22),rgba(167,139,250,0.18));
border-color:rgba(56,189,248,0.65);
color:#7dd3fc;
transform:translateY(-1px);
box-shadow:0 0 18px rgba(56,189,248,0.25),0 4px 12px rgba(56,189,248,0.15);
}

      `}</style>
    </nav>
  );
}