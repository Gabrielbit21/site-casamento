"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import styles from "./GrandDay.module.css";

export default function Guestbook({ preview = false }: { preview?: boolean }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const sending = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") {
      successRef.current?.focus({ preventScroll: true });
      successRef.current?.scrollIntoView({ behavior: "auto", block: "nearest" });
    }
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const author = name.trim(), body = message.trim();
    if (author.length < 2 || author.length > 100 || body.length < 3 || body.length > 2000) {
      setFeedback("Informe seu nome (2 a 100 caracteres) e sua mensagem (3 a 2000 caracteres).");
      setStatus("error");
      return;
    }
    sending.current = true;
    setStatus("sending");
    setFeedback("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const table = preview ? "wedding_guestbook_test_messages" : "wedding_guestbook_messages";
      const { error } = await supabase.from(table).insert({ author_name: author, message: body }).abortSignal(controller.signal);
      if (error) throw error;
      setStatus("sent");
      setName("");
      setMessage("");
    } catch (error) {
      console.error("Falha no envio do livro de mensagens:", error);
      setFeedback(controller.signal.aborted
        ? "O envio demorou mais que o esperado. Confira a conexão antes de tentar novamente."
        : preview
          ? "Não foi possível salvar o teste. Confira a conexão e se a janela de testes está aberta."
          : "Não foi possível enviar. Confira a conexão ou tente durante o Grande Dia.");
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  }

  return (
    <section id="mensagens" className={styles.guestbook}>
      <div className={styles.narrow}>
        <p className={styles.eyebrow}>LIVRO DE MENSAGENS</p>
        <h2>Palavras que levaremos para sempre.</h2>
        <p className={styles.copy}>Deixe uma mensagem, uma oração ou um desejo para nossa nova caminhada.</p>
        {preview && <p className={styles.hint}>Prévia de teste: mensagens serão salvas separadamente do livro oficial. Envio de testes disponível até 05/01/2027.</p>}
        {status === "sent" ? (
          <div ref={successRef} tabIndex={-1} className={styles.success} role="status">
            <h3>{preview ? "Mensagem de teste recebida!" : "Mensagem recebida!"}</h3>
            <p>{preview ? "Sua mensagem foi salva no banco de testes, sem alterar o livro oficial." : "Obrigado por deixar um pedacinho da sua história na nossa."}</p>
            <button type="button" className={styles.outlineButton} onClick={() => { setStatus("idle"); setFeedback(""); }}>Escrever outra mensagem</button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit} noValidate aria-busy={status === "sending"}>
            <label htmlFor="guestbook-name">Seu nome</label>
            <input id="guestbook-name" name="name" autoComplete="name" required minLength={2} maxLength={100}
              value={name} onChange={e => setName(e.target.value)} placeholder="Como devemos assinar sua mensagem?" disabled={status === "sending"} />
            <label htmlFor="guestbook-message">Sua mensagem</label>
            <textarea id="guestbook-message" name="message" required minLength={3} maxLength={2000} rows={6}
              value={message} onChange={e => setMessage(e.target.value)} placeholder="Escreva com carinho..." disabled={status === "sending"} />
            <div className={styles.formMeta}><span>Somente os noivos poderão ler.</span><span>{message.length}/2000</span></div>
            {status === "error" && <p role="alert" className={styles.error}>{feedback}</p>}
            <button type="submit" className={styles.action} disabled={status === "sending"}>
              {status === "sending" ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
