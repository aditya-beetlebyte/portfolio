import { useEffect, useRef, useState } from 'react';
import { answerQuestion, assistantIntro, suggestions } from '../data/assistant.js';

async function readSse(response, onText) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let full = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || '';
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const chunk = JSON.parse(payload);
        if (chunk.text) {
          full += chunk.text;
          onText(full.replace(/\*\*/g, ''));
        }
      } catch {
        // Skip incomplete SSE frames.
      }
    }
  }
  return full;
}

function renderValue(val) {
  const urlMatch = val.match(/(https?:\/\/[^\s]+)/);
  if (!urlMatch) return val;
  const idx = urlMatch.index;
  const url = urlMatch[0];
  return (
    <>
      {val.slice(0, idx)}
      <a href={url} target="_blank" rel="noreferrer" className="ask__a">{url}</a>
      {val.slice(idx + url.length)}
    </>
  );
}

function FormattedMsg({ text }) {
  const lines = text.split(/\r?\n/);
  return (
    <div className="ask__rich">
      {lines.map((raw, i) => {
        const line = raw.trim();
        if (!line) return <span key={i} className="ask__gap" />;

        // Numbered pointer: "1. Project — detail" or "1. Feature..."
        const num = line.match(/^(\d+\.)\s+(.*)$/);
        if (num) {
          const body = num[2];
          const dash = body.match(/^([^—–:-]{2,42})\s+[—–-]\s+(.*)$/);
          return (
            <div key={i} className="ask__item">
              <b className="ask__num">{num[1]}</b>
              <span>{dash ? <><strong>{dash[1]}</strong> — {renderValue(dash[2])}</> : renderValue(body)}</span>
            </div>
          );
        }

        // Bullet pointer: "- ..." or "• ..."
        const bul = line.match(/^[-•]\s+(.*)$/);
        if (bul) {
          return (
            <div key={i} className="ask__item">
              <b className="ask__num">•</b>
              <span>{renderValue(bul[1])}</span>
            </div>
          );
        }

        // Section heading: "Major functionalities:" or "Minor functionalities:"
        if (/^[A-Za-z][A-Za-z0-9\s/&+-]{1,36}:$/.test(line)) {
          return <div key={i} className="ask__sec">{line.slice(0, -1)}</div>;
        }

        // Key-value label: "What it is: ...", "Role: ...", "Stack: ...", "Link: ..."
        const kv = line.match(/^([A-Za-z][A-Za-z0-9\s/&+-]{1,28}):\s+(.+)$/);
        if (kv) {
          return (
            <div key={i} className="ask__kv">
              <strong>{kv[1]}:</strong> <span>{renderValue(kv[2])}</span>
            </div>
          );
        }

        return <div key={i} className="ask__p">{renderValue(line)}</div>;
      })}
    </div>
  );
}

export default function AskAi({ onOpenChange, request }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState(false);
  const [messages, setMessages] = useState([{ role: 'ai', text: assistantIntro }]);
  const list = useRef(null);
  const field = useRef(null);
  const lastReqId = useRef(null);

  useEffect(() => {
    fetch('/api/ask/status')
      .then((r) => (r.ok ? r.json() : { live: false }))
      .then((data) => setLive(Boolean(data.live)))
      .catch(() => setLive(false));
  }, []);

  useEffect(() => {
    onOpenChange?.(open);
    if (open) field.current?.focus();
  }, [open, onOpenChange]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  useEffect(() => {
    if (!request?.id || request.id === lastReqId.current) return;
    lastReqId.current = request.id;
    setOpen(true);
    ask(request.prompt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  const ask = async (text) => {
    const q = text.trim();
    if (!q || busy) return;
    const history = [...messages, { role: 'user', text: q }];
    setInput('');
    setMessages(history);
    setBusy(true);

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) throw new Error('offline');
      setLive(true);
      setMessages((m) => [...m, { role: 'ai', text: '' }]);
      const full = await readSse(res, (partial) => {
        setMessages((m) => {
          const next = [...m];
          next[next.length - 1] = { role: 'ai', text: partial };
          return next;
        });
      });
      if (!full.trim()) throw new Error('empty');
    } catch {
      setMessages((m) => {
        const next = m[m.length - 1]?.role === 'ai' && !m[m.length - 1].text ? m.slice(0, -1) : m;
        return [...next, { role: 'ai', text: answerQuestion(q) }];
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`ask ${open ? 'is-open' : ''}`}>
      {open && <button type="button" className="ask__scrim" aria-label="Close assistant" onClick={() => setOpen(false)} />}
      {open && (
        <section className="ask__panel" role="dialog" aria-modal="true" aria-label="Ask AI about this portfolio" data-lenis-prevent>
          <header className="ask__head">
            <div className="ask__brand">
              <span className="ask__mark" aria-hidden="true">✦</span>
              <div>
                <strong>Ask AI</strong>
                <span>{live ? 'Gemini · live project guide' : 'Projects, stack, hiring'}</span>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} data-cursor="hover" aria-label="Close assistant">✕</button>
          </header>
          <div className="ask__log" ref={list}>
            {messages.map((m, i) => (
              <div key={i} className={`ask__msg ask__msg--${m.role}${busy && i === messages.length - 1 && m.role === 'ai' ? ' is-streaming' : ''}`}>
                {m.role === 'ai'
                  ? (m.text ? <FormattedMsg text={m.text} /> : (busy ? 'Reading the project list…' : ''))
                  : m.text}
              </div>
            ))}
            {busy && messages[messages.length - 1]?.role === 'user' && (
              <div className="ask__msg ask__msg--ai ask__msg--wait">Reading the project list…</div>
            )}
          </div>
          <div className="ask__hints" aria-label="Suggested questions">
            {suggestions.map((s) => (
              <button type="button" key={s.label} onClick={() => ask(s.prompt)} data-cursor="hover" disabled={busy}>
                {s.label}
              </button>
            ))}
          </div>
          <form
            className="ask__form"
            onSubmit={(e) => { e.preventDefault(); ask(input); }}
          >
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a simple question"
              aria-label="Ask a question"
            />
            <button type="submit" data-cursor="hover" disabled={busy || !input.trim()}>Send</button>
          </form>
        </section>
      )}
      <button
        type="button"
        className="ask__fab"
        onClick={() => setOpen((v) => !v)}
        data-cursor="hover"
        aria-expanded={open}
        aria-label={open ? 'Close Ask AI' : 'Open Ask AI'}
      >
        <span className="ask__fab-icon" aria-hidden="true">{open ? '✕' : '✦'}</span>
        <span className="ask__fab-copy">
          <b>{open ? 'Close' : 'Ask AI'}</b>
          <small>{live ? 'Gemini live' : 'Project guide'}</small>
        </span>
      </button>
    </div>
  );
}
