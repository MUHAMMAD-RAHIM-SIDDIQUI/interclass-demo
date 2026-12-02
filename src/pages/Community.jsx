import { useState } from 'react';
import { Send, Users, MessageSquare, Clock, Wallet, Plus } from 'lucide-react';
import { HELP_REQUESTS, STUDY_GROUPS } from '../data/community';
import { storage } from '../utils/storage';
import { useDemo } from '../context/DemoContext';
import { useToast } from '../context/ToastContext';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

export default function Community() {
  const { profile } = useDemo();
  const toast = useToast();
  const [applied, setApplied] = useState(() => storage.get('interclass-applied-requests', []));
  const [myRequests, setMyRequests] = useState(() => storage.get('interclass-my-requests', []));
  const [threads, setThreads] = useState(() => storage.get('interclass-threads', {}));
  const [openRequest, setOpenRequest] = useState(null);
  const [openGroup, setOpenGroup] = useState(null);
  const [draft, setDraft] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ course: 'CSC 301', topic: '', budget: '', urgency: 'This week' });

  const allRequests = [...myRequests, ...HELP_REQUESTS];
  const activeRequest = allRequests.find((r) => r.id === openRequest) || null;
  const activeGroup = STUDY_GROUPS.find((g) => g.id === openGroup) || null;

  const threadMessages = (key, sample) => [...sample, ...(threads[key] || [])];

  const applyToHelp = (req) => {
    if (applied.includes(req.id)) return;
    const next = [...applied, req.id];
    setApplied(next);
    storage.set('interclass-applied-requests', next);
    setOpenRequest(req.id);
    setOpenGroup(null);
    toast(`You applied to help ${req.name} (demo).`, 'success');
  };

  const postRequest = () => {
    if (!form.topic.trim()) return toast('Describe what you need help with.', 'error');
    const req = {
      id: `mine-${Date.now()}`,
      name: profile.name,
      course: form.course,
      topic: form.topic.trim(),
      budget: Number(form.budget) || 0,
      urgency: form.urgency,
      replies: [],
      mine: true,
    };
    const next = [req, ...myRequests];
    setMyRequests(next);
    storage.set('interclass-my-requests', next);
    setForm({ course: 'CSC 301', topic: '', budget: '', urgency: 'This week' });
    setShowForm(false);
    toast('Your request was posted (saved on this device only).', 'success');
  };

  const sendMessage = (key) => {
    const text = draft.trim();
    if (!text) return;
    const next = { ...threads, [key]: [...(threads[key] || []), { name: profile.name, text, time: 'Just now' }] };
    setThreads(next);
    storage.set('interclass-threads', next);
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Community</h1>
          <p className="mt-1 text-sm text-navy/60">
            Ask for help, help a classmate, and study together. Sample content for the demo.
          </p>
        </div>
        <button onClick={() => setShowForm((v) => !v)} className="btn-primary">
          <Plus size={16} /> Ask for help
        </button>
      </div>

      {showForm && (
        <div className="card p-5">
          <h2 className="font-display text-lg font-bold text-navy">Post a help request</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Select
              label="Course"
              id="course"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
            >
              {['CSC 301', 'MTH 201', 'EEE 201', 'CSC 201', 'PHY 202'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
            <Select
              label="When do you need it?"
              id="urgency"
              value={form.urgency}
              onChange={(e) => setForm({ ...form, urgency: e.target.value })}
            >
              {['Today', 'This week', 'Before Friday', 'Flexible'].map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>
            <Input
              label="What do you need help with?"
              id="topic"
              placeholder="e.g. Recursion in CSC 201"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              className="sm:col-span-2"
            />
            <Input
              label="Budget (₦ per hour, optional)"
              id="budget"
              type="number"
              min={0}
              placeholder="2000"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
            />
          </div>
          <p className="mt-3 text-[11px] text-navy/40">
            Demo preview, requests stay on this device and are not sent anywhere.
          </p>
          <div className="mt-4 flex gap-2">
            <button onClick={postRequest} className="btn-primary">
              Post request
            </button>
            <button onClick={() => setShowForm(false)} className="btn-outline">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div>
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
          <MessageSquare size={18} className="text-royal" /> Get Help board
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {allRequests.map((r) => {
            const hasApplied = applied.includes(r.id);
            return (
              <div key={r.id} className="card flex flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-lg bg-royal/10 px-2.5 py-1 text-xs font-bold text-royal">{r.course}</span>
                  {r.mine && <Badge tone="free">Your request</Badge>}
                </div>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-navy">{r.topic}</h3>
                <p className="mt-1 text-xs text-navy/50">
                  by {r.name} · {r.replies.length + (threads[`req-${r.id}`]?.length || 0)} replies
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-navy/50">
                  {Number(r.budget) > 0 && (
                    <span className="inline-flex items-center gap-1 rounded bg-surface px-2 py-0.5">
                      <Wallet size={11} /> ₦{Number(r.budget).toLocaleString()}/hr
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded bg-surface px-2 py-0.5">
                    <Clock size={11} /> {r.urgency}
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => {
                      setOpenRequest(openRequest === r.id ? null : r.id);
                      setOpenGroup(null);
                    }}
                    className="btn-outline flex-1 text-xs"
                  >
                    View thread
                  </button>
                  <button
                    onClick={() => applyToHelp(r)}
                    disabled={hasApplied || r.mine}
                    className="btn-primary flex-1 text-xs"
                  >
                    {hasApplied ? 'Applied' : r.mine ? 'Your post' : 'Apply to help'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeRequest && (
        <ThreadPanel
          title={`${activeRequest.course}: ${activeRequest.topic}`}
          subtitle={`Request by ${activeRequest.name}`}
          messages={threadMessages(`req-${activeRequest.id}`, activeRequest.replies)}
          draft={draft}
          setDraft={setDraft}
          onSend={() => sendMessage(`req-${activeRequest.id}`)}
          onClose={() => setOpenRequest(null)}
        />
      )}

      <div>
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
          <Users size={18} className="text-royal" /> Study Groups
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {STUDY_GROUPS.map((g) => (
            <button
              key={g.id}
              onClick={() => {
                setOpenGroup(openGroup === g.id ? null : g.id);
                setOpenRequest(null);
              }}
              className={`card min-w-0 p-5 text-left transition hover:-translate-y-1 hover:shadow-card-lg ${
                openGroup === g.id ? 'ring-2 ring-royal' : ''
              }`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal/10 text-royal">
                <Users size={20} />
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-navy">{g.name}</h3>
              <p className="mt-0.5 text-xs text-navy/50">{g.course}</p>
              <p className="mt-2 text-xs text-navy/60">
                {g.members} members · {g.messages.length + (threads[`grp-${g.id}`]?.length || 0)} messages
              </p>
              <p className="mt-2 truncate text-xs italic text-navy/50">
                &ldquo;{g.messages[g.messages.length - 1].text}&rdquo;
              </p>
            </button>
          ))}
        </div>
      </div>

      {activeGroup && (
        <ThreadPanel
          title={activeGroup.name}
          subtitle={`${activeGroup.course} · ${activeGroup.members} members`}
          messages={threadMessages(`grp-${activeGroup.id}`, activeGroup.messages)}
          draft={draft}
          setDraft={setDraft}
          onSend={() => sendMessage(`grp-${activeGroup.id}`)}
          onClose={() => setOpenGroup(null)}
        />
      )}
    </div>
  );
}

function ThreadPanel({ title, subtitle, messages, draft, setDraft, onSend, onClose }) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-navy/5 p-4">
        <div>
          <h3 className="font-display text-base font-bold text-navy">{title}</h3>
          <p className="text-xs text-navy/50">{subtitle}</p>
        </div>
        <button onClick={onClose} className="rounded-lg px-2 py-1 text-sm text-navy/40 hover:bg-navy/5 hover:text-navy">
          Close
        </button>
      </div>
      <div className="max-h-80 space-y-3 overflow-y-auto p-4 sm:p-5">
        {messages.length === 0 && (
          <p className="text-sm text-navy/50">No replies yet. Be the first to help.</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className="flex gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-[11px] font-bold text-gold">
              {m.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
            </span>
            <div className="min-w-0 rounded-2xl rounded-tl-sm border border-navy/5 bg-surface px-3.5 py-2.5">
              <p className="text-xs font-semibold text-navy">
                {m.name} <span className="font-normal text-navy/40">· {m.time}</span>
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-navy/80">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="border-t border-navy/5 px-4 pt-2 text-[11px] text-navy/40">
        Sample conversation, demo only. Your messages stay on this device.
      </p>
      <div className="flex items-end gap-2 p-3 sm:p-4">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSend();
          }}
          placeholder="Write a reply…"
          className="input flex-1"
        />
        <button onClick={onSend} disabled={!draft.trim()} className="btn-primary h-11 shrink-0 px-4">
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
