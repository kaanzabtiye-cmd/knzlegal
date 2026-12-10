import { useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n.jsx";
import { OFFICE_EMAIL, PHONES, copyText } from "./Layout.jsx";
import { FALLBACKS, IMAGES } from "../content/images.js";
import { Tilt } from "./Motion.jsx";
import { LINK_RE, posts } from "../content/posts.js";

/** Fotoğraf; dosya yoksa degrade arka plan kalır. */
export function Photo({ src, index = 0, alt = "", className = "", children, eager = false }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={"photo " + className} style={{ background: FALLBACKS[index % FALLBACKS.length] }}>
      {ok && src && <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setOk(false)} />}
      {children}
    </div>
  );
}

export const Arrow = ({ dir }) => (
  <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={dir === "rtl" ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M0 6h16M11 1l5 5-5 5" />
  </svg>
);

export function SectionHead({ eyebrow, title, action, light = false }) {
  return (
    <div className={"section-head reveal" + (light ? " light" : "")}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function PracticeCard({ item, index = 0 }) {
  const { t, dir, href } = useI18n();
  const first = item.points.slice(0, 2).map((p) => p[0]).join(" · ");
  return (
    <Tilt className="pcard-tilt">
      <Link className="pcard" to={href("practice", item.id)}>
        <Photo className="pimg" src={IMAGES.practice[index]} index={index} alt="" />
        <div className="pbody">
          <span className="num">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{first}</p>
          <span className="more">{t.practice.showMore} <Arrow dir={dir} /></span>
        </div>
      </Link>
    </Tilt>
  );
}

export function PostCard({ post, index = 0, featured = false }) {
  const { t, dir, href, fmtDate } = useI18n();
  const meta = t.blog.posts[post.slug];
  if (!meta) return null;
  return (
    <Link className={"bcard reveal" + (featured ? " featured" : "")} to={href("blog", post.slug)} style={{ "--d": `${(index % 3) * 80}ms` }}>
      <Photo className="bcard-img" src={IMAGES.post(post.slug)} index={index + 3} alt="">
        <span className="tag">{t.blog.categories[post.category] || post.category}</span>
      </Photo>
      <div className="bcard-body">
        <time dateTime={post.date}>{fmtDate(post.date)}</time>
        <h3>{meta.title}</h3>
        <p>{meta.summary}</p>
        <span className="more">{t.home.continue} <Arrow dir={dir} /></span>
      </div>
    </Link>
  );
}

/** Gövde metni: "## " başlık, "- " madde, "> " alıntı, diğer satırlar paragraf.
 *  Satır içi bağlantı: [metin](blog:slug) site içi yazıya, [metin](https://...) dış kaynağa gider. */
export function PostBody({ body }) {
  const { href } = useI18n();
  const inline = (text, key) => {
    const out = [];
    let last = 0, n = 0;
    for (const m of text.matchAll(LINK_RE)) {
      if (m.index > last) out.push(text.slice(last, m.index));
      const [, label, target] = m;
      if (target.startsWith("blog:")) {
        const slug = target.slice(5);
        out.push(posts.some((p) => p.slug === slug)
          ? <Link key={`${key}-${n++}`} to={href("blog", slug)}>{label}</Link>
          : label);
      } else {
        out.push(<a key={`${key}-${n++}`} href={target} target="_blank" rel="noopener noreferrer">{label}</a>);
      }
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  };
  const blocks = [];
  let ul = null;
  let table = null; // "| a | b |" satırları tablo olur; ilk satır başlık, "| --- |" ayırıcı satırı atlanır
  const cells = (line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
  body.split("\n").forEach((raw, i) => {
    const line = raw.replace(/\r$/, "");
    if (line.trim().startsWith("|")) {
      ul = null;
      const row = cells(line);
      if (row.every((c) => /^:?-{3,}:?$/.test(c))) return;
      if (!table) {
        table = [];
        blocks.push(
          <div className="table-wrap" key={i}>
            <table>
              <thead><tr>{row.map((c, k) => <th key={k} scope="col">{inline(c, `${i}-${k}`)}</th>)}</tr></thead>
              <tbody>{table}</tbody>
            </table>
          </div>
        );
      } else {
        table.push(<tr key={i}>{row.map((c, k) => <td key={k}>{inline(c, `${i}-${k}`)}</td>)}</tr>);
      }
      return;
    }
    table = null;
    if (!line.trim()) { ul = null; return; }
    if (line.startsWith("## ")) { ul = null; blocks.push(<h2 key={i}>{line.slice(3)}</h2>); }
    else if (line.startsWith("### ")) { ul = null; blocks.push(<h3 key={i}>{line.slice(4)}</h3>); }
    else if (line.startsWith("- ")) {
      if (!ul) { ul = []; blocks.push(<ul key={i}>{ul}</ul>); }
      ul.push(<li key={i}>{inline(line.slice(2), i)}</li>);
    }
    else if (line.startsWith("> ")) { ul = null; blocks.push(<blockquote key={i}>{inline(line.slice(2), i)}</blockquote>); }
    else { ul = null; blocks.push(<p key={i}>{inline(line, i)}</p>); }
  });
  return <>{blocks}</>;
}

export function CopyButton({ text, label, className = "copybtn" }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <button className={className} type="button" onClick={async () => { await copyText(text); setDone(true); setTimeout(() => setDone(false), 1600); }}>
      {done ? t.contact.copied : (label || t.contact.copy)}
    </button>
  );
}

/** Form gönderimi: statik barındırmada sunucu olmadığı için mesaj hazırlanır, kopyalanır veya posta uygulaması açılır. */
export function ComposedNotice({ text, subject, success }) {
  const { t } = useI18n();
  return (
    <div className="notice">
      <p>{success}</p>
      <pre>{text}</pre>
      <div className="notice-actions">
        <CopyButton text={text} className="btn btn-outline btn-sm" />
        <a className="btn btn-outline btn-sm" href={`mailto:${OFFICE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>{t.contact.openMail}</a>
      </div>
    </div>
  );
}

/** Formların altındaki kısa bilgilendirme: KVKK aydınlatma metnine bağlantı (onay kutusu değil; aydınlatma rızadan ayrıdır). */
export function PrivacyNote() {
  const { t, href } = useI18n();
  return <p className="form-privacy">{t.privacy.formNote} <Link to={href("privacy")}>{t.privacy.linkLabel}</Link></p>;
}

export function ContactSection({ presetSubject, compact = false }) {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", msg: presetSubject ? presetSubject + ": " : "" });
  const [result, setResult] = useState(null);
  const today = (new Date().getDay() + 6) % 7;
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.msg.trim()) { setResult({ error: t.contact.missing }); return; }
    setResult({ text: `${t.contact.name}: ${form.name.trim()}\n${t.contact.email}: ${form.email.trim()}\n\n${form.msg.trim()}` });
  };
  return (
    <section className={"section contact-band" + (compact ? " compact" : "")} id="contact">
      <div className="wrap">
        <SectionHead eyebrow={t.nav.contact} title={t.contact.title} />
        <div className="contact-grid">
          <div className="contact-col reveal">
            <h3>{t.contact.formTitle}</h3>
            <form className="form" noValidate onSubmit={submit}>
              <div className="field"><label htmlFor="mName">{t.contact.name}</label><input id="mName" name="name" type="text" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="field"><label htmlFor="mEmail">{t.contact.email}</label><input id="mEmail" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div className="field"><label htmlFor="mMsg">{t.contact.message}</label><textarea id="mMsg" name="message" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} /></div>
              <div className="form-actions"><button className="btn btn-gold" type="submit">{t.contact.send}</button></div>
              <PrivacyNote />
              {result?.error && <div className="notice"><p>{result.error}</p></div>}
              {result?.text && <ComposedNotice text={result.text} subject="KNZ Legal" success={t.contact.success} />}
            </form>
          </div>
          <div className="contact-col reveal" style={{ "--d": "120ms" }}>
            <h3>{t.contact.visitTitle}</h3>
            <div className="cinfo">
              <strong>{t.contact.firm}</strong>
              <p>{t.contact.address}</p>
              <div className="copyrow"><a className="val" href={"mailto:" + OFFICE_EMAIL}>{OFFICE_EMAIL}</a><CopyButton text={OFFICE_EMAIL} /></div>
              {PHONES.map((p) => <div key={p.tel} className="copyrow"><a className="val" href={"tel:" + p.tel}>{p.label}</a><CopyButton text={p.tel} /></div>)}
            </div>
            <div>
              <h3>{t.contact.hoursTitle}</h3>
              <table className="hours"><tbody>
                {t.contact.days.map((d, i) => <tr key={d} className={i === today ? "today" : undefined}><td>{d}</td><td>{t.contact.hours[i]}</td></tr>)}
              </tbody></table>
            </div>
            <a className="btn btn-outline" href="https://www.google.com/maps/search/?api=1&query=Ho%C5%9Fdere+Caddesi+166%2F1+%C3%87ankaya+Ankara" target="_blank" rel="noopener">{t.contact.directions}</a>
          </div>
        </div>
        {!compact && null}
        <div className="map reveal">
          <iframe title="KNZ Legal — Ankara" src="https://www.google.com/maps?q=Ho%C5%9Fdere+Caddesi+166%2F1+%C3%87ankaya+Ankara&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
