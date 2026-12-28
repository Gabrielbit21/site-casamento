import type { Metadata } from "next";

import MomentsUpload from "./MomentsUpload";
import type { WeddingSearchParams } from "@/lib/weddingMode";

export const metadata: Metadata = {
  title:
    "Compartilhe um momento | Gabriel & Luana",
  description:
    "Compartilhe uma foto e uma mensagem para o mural de momentos do casamento de Gabriel e Luana.",
};

export default async function MomentsPage({ searchParams }: { searchParams: WeddingSearchParams }) {
  const query = await searchParams;
  return <MomentsUpload preview={query.modo === "grande-dia"} />;
}