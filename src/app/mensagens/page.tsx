import Link from "next/link";
import { redirect } from "next/navigation";
import { readWeddingMode, type WeddingSearchParams } from "@/lib/weddingMode";
import styles from "@/components/GrandDay.module.css";
export const dynamic = "force-dynamic";
export default async function MessagesPage({ searchParams }: { searchParams: WeddingSearchParams }) {
  const query = await searchParams;
  if (query.modo === "grande-dia") redirect("/?modo=grande-dia#mensagens");
  if (await readWeddingMode() === "grande-dia") redirect("/#mensagens");
  return <main className={styles.guestbook}><div className={styles.narrow}>
    <p className={styles.eyebrow}>GABRIEL &amp; LUANA</p>
    <h2>Livro de mensagens</h2>
    <p className={styles.copy}>O livro de mensagens estará disponível durante o Grande Dia.</p>
    <div className={styles.quickLinks}><Link href="/" className={styles.action}>Voltar ao casamento</Link></div>
  </div></main>;
}
