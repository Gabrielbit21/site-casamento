import Image from "next/image";
import Link from "next/link";
import WeddingDetails from "@/components/WeddingDetails";
import WhiteTransition from "@/components/WhiteTransition";
import MomentsFeed from "@/components/MomentsFeed";
import FloatingMenu from "@/components/FloatingMenu";
import Guestbook from "@/components/Guestbook";
import WeddingModeRefresh from "@/components/WeddingModeRefresh";
import { weddingMenu } from "@/lib/weddingMenu";
import styles from "./GrandDay.module.css";
export default function GrandDay({ preview }: { preview: boolean }) {
  const hasMenu = weddingMenu.length > 0;
  return (
    <main className={styles.day}>
      {!preview && <WeddingModeRefresh mode="grande-dia" />}
      {preview && <aside className={styles.previewNotice}>Prévia do Grande Dia · <Link href="/">Voltar à versão oficial</Link></aside>}
      <section id="inicio" className={styles.welcome}>
        <div className={styles.narrow}>
          <Image src="/images/monograma-gl-branco-site.png" width={116} height={116} alt="Gabriel e Luana" className={styles.monogram} priority />
          <p className={styles.eyebrow}>NOSSA HISTÓRIA · 28.08.2027</p>
          <h1>O grande dia chegou!</h1>
          <p className={styles.copy}>Hoje, celebramos o amor e a alegria de viver este momento ao lado de vocês. Que cada instante se transforme em uma lembrança especial.</p>
          <div className={styles.quickLinks}>
            <a href="#casamento" className={styles.outlineButton}>Locais do casamento</a>
            <Link href={preview ? "/momentos?modo=grande-dia" : "/momentos"} className={styles.action}>Registrar momento</Link>
          </div>
        </div>
      </section>
      <WeddingDetails greatDay />
      <WhiteTransition />
      <div id="momentos"><MomentsFeed preview={preview} /></div>
      {(hasMenu || preview) && (
        <section id="cardapio" className={styles.menu}>
          <div className={styles.narrow}>
            <p className={styles.eyebrow}>GASTRONOMIA</p>
            <h2>Sabores da nossa festa.</h2>
            {hasMenu ? <div className={styles.menuList}>
              {weddingMenu.map(category => (
                <details key={category.title} className={styles.category}>
                  <summary><span>{category.title}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></summary>
                  {category.description && <p className={styles.menuNote}>{category.description}</p>}
                  <ul>{category.items.map(item => <li key={item}>{item}</li>)}</ul>
                </details>
              ))}
            </div> : <p className={styles.copy}>Cardápio em preparação. Esta seção será preenchida após a confirmação do fornecedor.</p>}
          </div>
        </section>
      )}
      <Guestbook preview={preview} />
      <footer className={styles.footer}>
        <Image src="/images/monograma-gl-branco-site.png" width={90} height={90} alt="G&L" className={styles.monogram} />
        <h2>Obrigado por fazer parte da nossa história.</h2>
        <p>Gabriel &amp; Luana · 28.08.2027</p>
      </footer>
      <FloatingMenu greatDay preview={preview} hasMenu={hasMenu || preview} />
    </main>
  );
}
