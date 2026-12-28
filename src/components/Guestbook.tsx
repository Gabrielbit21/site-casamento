"use client";
import { useRef, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import styles from "./GrandDay.module.css";
export default function Guestbook({ preview = false }: { preview?: boolean }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sending = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || name.trim().length < 2 || message.trim().length < 3) return;
    sending.current = true;
    setStatus("sending");
    try {
      if (!preview) {
        const { error } = await supabase.from("wedding_guestbook_messages")
          .insert({ author_name: name.trim(), message: message.trim() });
        if (error) throw error;
      }
      setStatus("sent"); setName(""); setMessage("");
    } catch { setStatus("error"); }
    finally { sending.current = false; }
  }
  return (
    <section id="mensagens" className={styles.guestbook}>
      <div className={styles.narrow}>
        <p className={styles.eyebrow}>LIVRO DE MENSAGENS</p>
        <h2>Palavras que levaremos para sempre.</h2>
        <p className={styles.copy}>Deixe uma mensagem, uma oração ou um desejo para nossa nova caminhada.</p>
        {preview && <p className={styles.hint}>Prévia de teste. As mensagens não serão gravadas.</p>}
        {status === "sent" ? (
          <div className={styles.success} role="status">
            <h3>{preview ? "Teste concluído!" : "Mensagem recebida!"}</h3>
            <p>{preview ? "Nenhuma mensagem foi gravada no livro." : "Obrigado por deixar um pedacinho da sua história na nossa."}</p>
            <button type="button" className={styles.outlineButton} onClick={() => setStatus("idle")}>Escrever outra mensagem</button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit}>
            <label htmlFor="guestbook-name">Seu nome</label>
            <input id="guestbook-name" name="name" autoComplete="name" required minLength={2} maxLength={100}
              value={name} onChange={e => setName(e.target.value)} placeholder="Como devemos assinar sua mensagem?" disabled={status === "sending"} />
            <label htmlFor="guestbook-message">Sua mensagem</label>
            <textarea id="guestbook-message" name="message" required minLength={3} maxLength={2000} rows={6}
              value={message} onChange={e => setMessage(e.target.value)} placeholder="Escreva com carinho..." disabled={status === "sending"} />
            <div className={styles.formMeta}><span>Somente os noivos poderão ler.</span><span>{message.length}/2000</span></div>
            {status === "error" && <p role="alert" className={styles.error}>Não foi possível enviar. Confira a conexão ou tente durante o Grande Dia.</p>}
            <button type="submit" className={styles.action} disabled={status === "sending" || name.trim().length < 2 || message.trim().length < 3}>
              {status === "sending" ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
