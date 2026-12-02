import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, ImagePlus, Sparkles, Trash2, Bot, User, X } from 'lucide-react';
import { EXAMPLE_QUESTIONS, SUGGESTED_TOPICS, getSimulatedResponse } from '../data/aiResponses';
import { useToast } from '../context/ToastContext';
import { useDemo } from '../context/DemoContext';

export default function AITutor() {
  const location = useLocation();
  const { profile } = useDemo();
  const firstName = (profile.name || 'there').split(' ')[0];
  const autoSent = useRef(false);
  const timerRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        `Hi ${firstName}, I'm your AI study assistant (simulated demo). Ask me any academic question and I'll walk you through it step by step.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const fileRef = useRef();
  const toast = useToast();

  const scrollRef = useRef(null);

  const scrollDown = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, 50);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      return toast('Please upload an image file.', 'error');
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage({ name: file.name, dataUrl: reader.result });
      toast('Image attached (preview only, not actually analysed).', 'info');
    };
    reader.readAsDataURL(file);
  };

  const send = (text) => {
    if (loading) return;
    const q = (text ?? input).trim();
    if (!q && !image) return;
    const userMsg = { role: 'user', content: q || '(Image question)', image: image?.dataUrl };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setImage(null);
    setLoading(true);
    scrollDown();

    timerRef.current = setTimeout(() => {
      const res = getSimulatedResponse(q || '');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          type: 'explanation',
          title: res.title,
          steps: res.steps,
          final: res.final,
        },
      ]);
      setLoading(false);
      scrollDown();
      timerRef.current = null;
    }, 1200);
  };

  const clear = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLoading(false);
    setMessages([
      {
        role: 'assistant',
        content:
          "Chat cleared. Ask me another academic question and I'll respond with a simulated, step-by-step explanation.",
      },
    ]);
    setInput('');
    setImage(null);
    toast('Chat cleared.', 'info');
  };

  // A question sent from the Past Questions page is asked once on mount.
  useEffect(() => {
    const q = location.state?.question;
    if (q && !autoSent.current) {
      autoSent.current = true;
      send(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cancel any pending simulated response when leaving the page.
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">AI Tutor</h1>
          <p className="mt-1 text-sm text-navy/60">
            Simulated AI assistant for demo purposes. Responses are predefined, not from a live AI API.
          </p>
        </div>
        <button onClick={clear} className="btn-outline text-rose-600 hover:bg-rose-50">
          <Trash2 size={16} /> Clear chat
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <div className="card flex h-[68vh] flex-col lg:col-span-3">
          <div ref={scrollRef} className="scrollbar-thin flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
            {messages.map((m, i) => (
              <ChatBubble key={i} message={m} />
            ))}
            {loading && (
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-royal/10 text-royal">
                  <Bot size={18} />
                </span>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-surface px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-2 w-2 animate-bounce-dot rounded-full bg-royal/70"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-navy/5 p-3 sm:p-4">
            {image && (
              <div className="mb-2 inline-flex items-center gap-2 rounded-xl border border-navy/10 bg-surface p-2 pr-3 text-xs">
                <img src={image.dataUrl} alt="preview" className="h-10 w-10 rounded-lg object-cover" />
                <span className="max-w-[120px] truncate text-navy/70">{image.name}</span>
                <button onClick={() => setImage(null)} className="text-navy/40 hover:text-rose-600">
                  <X size={14} />
                </button>
              </div>
            )}
            <div className="flex items-end gap-2">
              <button
                onClick={() => fileRef.current?.click()}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-navy/10 bg-white text-navy/60 hover:bg-surface"
                title="Upload image"
              >
                <ImagePlus size={18} />
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                placeholder="Ask a question… (e.g. Explain binary search complexity)"
                className="input max-h-32 min-h-[44px] flex-1 resize-none py-3"
              />
              <button
                onClick={() => send()}
                disabled={loading || (!input.trim() && !image)}
                className="btn-primary h-11 shrink-0 px-4"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="mt-2 text-[11px] text-navy/40">
              Demo simulation · Uploaded images are previewed but not analysed.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-navy">
              <Sparkles size={16} className="text-gold" /> Example questions
            </h3>
            <div className="mt-3 space-y-2">
              {EXAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  disabled={loading}
                  className="w-full rounded-xl border border-navy/5 bg-surface p-3 text-left text-xs text-navy/70 transition hover:border-royal/30 hover:bg-white disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display text-sm font-bold text-navy">Suggested topics</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTED_TOPICS.map((t) => (
                <button
                  key={t}
                  onClick={() => send(`Explain ${t} with an example.`)}
                  disabled={loading}
                  className="rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs font-medium text-navy/70 hover:border-royal/30 hover:text-royal disabled:opacity-50"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ message }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="flex max-w-[85%] items-start gap-2 sm:max-w-[70%]">
          <div className="rounded-2xl rounded-tr-sm bg-royal px-4 py-3 text-sm text-white shadow-card">
            {message.image && (
              <img src={message.image} alt="upload" className="mb-2 max-h-40 rounded-lg object-cover" />
            )}
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-gold">
            <User size={16} />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-royal/10 text-royal">
        <Bot size={18} />
      </span>
      <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-navy/5 bg-white p-4 shadow-card sm:max-w-[80%]">
        {message.type === 'explanation' ? (
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-royal/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-royal">
                Simulated AI
              </span>
              <h4 className="font-display text-sm font-bold text-navy">{message.title}</h4>
            </div>
            <div className="mt-3 space-y-2.5">
              {message.steps.map((s, i) => (
                <div key={i} className="flex gap-2.5 text-sm text-navy/80">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-navy text-[10px] font-bold text-gold">
                    {i + 1}
                  </span>
                  <p
                    className="leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: s.replace(/\*\*(.+?)\*\*/g, '<strong class="text-navy">$1</strong>'),
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Final answer</p>
              <p className="mt-1 text-sm font-medium text-emerald-900">{message.final}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-navy/80">{message.content}</p>
        )}
      </div>
    </div>
  );
}
