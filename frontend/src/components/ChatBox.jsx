import React, { useEffect, useRef, useState } from 'react';
export default function ChatBox({ socket, code, name, messages, typing, onMessage }) {
  const [draft, setDraft] = useState(''); const input = useRef(null); const typingTimer = useRef(null);
  useEffect(() => { if (input.current) input.current.scrollTop = input.current.scrollHeight; }, [messages]);
  function send(e) { e.preventDefault(); const text = draft.trim(); if (!text) return; onMessage(text); setDraft(''); socket?.emit('typing', { code, sender: name, isTyping: false }); }
  function change(value) { setDraft(value); socket?.emit('typing', { code, sender: name, isTyping: value.length > 0 }); clearTimeout(typingTimer.current); typingTimer.current = setTimeout(() => socket?.emit('typing', { code, sender: name, isTyping: false }), 1000); }
  return <section className="chat-panel"><div className="panel-heading"><span>Little messages</span><span className="tiny-live">● private</span></div><div className="chat-messages" ref={input}>{messages.map(m => <div key={m.id} className={`chat-bubble ${m.sender === name ? 'mine' : 'theirs'}`}><small>{m.sender}</small><div>{m.message}</div></div>)}{typing && <div className="typing-note">Your person is typing…</div>}</div><form className="chat-form" onSubmit={send}><input value={draft} onChange={e => change(e.target.value)} placeholder="Say something soft…" maxLength={1000}/><button type="submit" aria-label="Send message">↗</button></form></section>;
}
