// Shows an FAQ answer with every WhatsApp mention as a clickable link instead of a raw URL.
const WHATSAPP = /(?:WhatsApp(?: us)?(?: at| on)?:?\s*)?\(?(https:\/\/wa\.me\/\d+)\)?|WhatsApp us/g;
const MAIN_WHATSAPP = "https://wa.me/919901666139";

export function LinkedAnswer({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(WHATSAPP)) {
    parts.push(
      text.slice(last, m.index),
      <a
        key={m.index}
        href={m[1] ?? MAIN_WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[#5F7F62] underline underline-offset-4"
      >
        WhatsApp us
      </a>
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
