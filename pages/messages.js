import { useState } from 'react';

const initialMessages = [
  { id: 1, text: 'Hey, ready for today\'s drop?', mine: false, seen: true },
  { id: 2, text: 'Yes! Send me product link.', mine: true, seen: true },
  { id: 3, text: 'Done, check store tab.', mine: false, seen: false }
];

export default function MessagesPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [text, setText] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: Date.now(), text, mine: true, seen: false }]);
    setText('');
  };

  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Messages</h1>
      <p className="mb-3 text-xs text-slate-400">Firebase Realtime chat hookup ready in /lib/firebase.js</p>
      <div className="mb-3 space-y-2 rounded-xl border border-border bg-card p-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`max-w-[80%] rounded-xl p-2 text-sm ${msg.mine ? 'ml-auto bg-accent' : 'bg-slate-800'}`}>
            {msg.text}
            <div className="mt-1 text-[10px] text-slate-300">{msg.mine ? (msg.seen ? 'Seen' : 'Delivered') : 'Received'}</div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} className="flex-1 rounded-lg bg-slate-900 p-2 text-sm" placeholder="Type a message" />
        <button className="rounded-lg bg-accent px-4 text-sm">Send</button>
      </form>
    </div>
  );
}
