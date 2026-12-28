import Link from "next/link";
import Gifts from "@/components/Gifts";
import type { WeddingSearchParams } from "@/lib/weddingMode";
import styles from "@/components/GrandDay.module.css";
export default async function PresentsPage({ searchParams }: { searchParams: WeddingSearchParams }) {
  const query = await searchParams;
  return <main>
    <div className={styles.backBar}><Link href={query.modo === "grande-dia" ? "/?modo=grande-dia" : "/"}>← Voltar ao casamento</Link></div>
    <Gifts />
  </main>;
}
