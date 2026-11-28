"use client";

import { useState } from "react";

type Channel = "sms" | "wa1" | "wa2";

interface Message {
  id: string;
  channel: Channel;
  from: string;
  time: string;
  body: string;
  isOrder: boolean;
  status: "pending" | "approved" | "edited";
}

const CHANNEL_STYLE: Record<Channel, { label: string; color: string; bg: string }> = {
  sms: { label: "SMS", color: "#60a5fa", bg: "rgba(96,165,250,0.15)" },
  wa1: { label: "WA 1", color: "#25d366", bg: "rgba(37,211,102,0.15)" },
  wa2: { label: "WA 2", color: "#128c7e", bg: "rgba(18,140,126,0.15)" },
};

const MOCK: Message[] = [
  { id: "1", channel: "sms", from: "Carlos López", time: "10:42", body: "Necesito un auto para mañana 8am, de Midtown a JFK.", isOrder: true, status: "pending" },
  { id: "2", channel: "wa1", from: "Ana Pérez", time: "10:38", body: "¿A qué hora pasas?", isOrder: false, status: "pending" },
  { id: "3", channel: "wa2", from: "Robert", time: "10:15", body: "Pickup at 260 Penn St, Marcy Ave. ASAP.", isOrder: true, status: "pending" },
];

function detectOrder(text: string): boolean {
  const keys = ["necesito", "para", "reservar", "pickup", "jfk", "lga", "ewr"];
  return keys.some((k) => text.toLowerCase().includes(k));
}

export default function MobileInbox() {
  const [messages, setMessages] = useState(MOCK);
  const [open, setOpen] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const pending = messages.filter((m) => m.status === "pending").length;
  const current = messages.find((m) => m.id === open);

  function approve(id: string) {
    setMessages((ms) => ms.map((m) => (m.id === id ? { ...m, status: "approved" } : m)));
    setOpen(null);
  }

  function startEdit(m: Message) {
    setDraft(m.body);
  }

  function saveEdit(id: string) {
    setMessages((ms) =>
      ms.map((m) =>
        m.id === id ? { ...m, body: draft, status: "edited", isOrder: detectOrder(draft) } : m
      )
    );
    setOpen(null);
    setDraft("");
  }

  if (!open) {
    return (
      <div style={{ background: "#0b0d12", color: "#f2f3f7", minHeight: "100vh", fontFamily: "system-ui" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 16px 8px" }}>
          <span style={{ fontSize: 20, fontWeight: 700 }}>Bandeja</span>
          <span style={{ background: "#f5b73f", color: "#000", borderRadius: 999, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>
            {pending} pendientes
          </span>
        </div>
        <div>
          {messages
            .filter((m) => m.status === "pending")
            .map((m) => {
              const ch = CHANNEL_STYLE[m.channel];
              return (
                <div
                  key={m.id}
                  onClick={() => setOpen(m.id)}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "14px 16px",
                    borderBottom: "1px solid #1a1c24",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      color: ch.color,
                      background: ch.bg,
                      borderRadius: 6,
                      padding: "4px 8px",
                      fontSize: 11,
                      fontWeight: 700,
                      height: "fit-content",
                    }}
                  >
                    {ch.label}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 600 }}>{m.from}</span>
                      <span style={{ fontSize: 12, color: "#9a9cb0" }}>{m.time}</span>
                    </div>
                    <div style={{ fontSize: 14, color: "#c9cbd8", marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {m.isOrder && (
                        <span style={{ background: "#f5b73f", color: "#000", borderRadius: 4, padding: "1px 6px", fontSize: 10, fontWeight: 700, marginRight: 6 }}>
                          ORDEN
                        </span>
                      )}
                      {m.body}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    );
  }

  const ch = CHANNEL_STYLE[current!.channel];
  return (
    <div style={{ background: "#0b0d12", color: "#f2f3f7", minHeight: "100vh", fontFamily: "system-ui", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px" }}>
        <button onClick={() => setOpen(null)} style={{ background: "none", border: "none", color: "#f2f3f7", fontSize: 24, cursor: "pointer" }}>
          ‹
        </button>
        <span style={{ fontWeight: 700 }}>{current!.from}</span>
        <div style={{ color: ch.color, background: ch.bg, borderRadius: 6, padding: "4px 8px", fontSize: 11, fontWeight: 700 }}>{ch.label}</div>
      </div>

      <div style={{ flex: 1, padding: "0 16px" }}>
        <div style={{ background: "#14161d", borderRadius: 16, padding: 16 }}>
          {current!.isOrder && (
            <div style={{ background: "#f5b73f", color: "#000", borderRadius: 6, padding: "4px 8px", fontSize: 11, fontWeight: 700, marginBottom: 8, display: "inline-block" }}>
              ORDEN DE TRABAJO
            </div>
          )}
          <p style={{ margin: 0, lineHeight: 1.5 }}>{current!.body}</p>
          <div style={{ fontSize: 12, color: "#9a9cb0", marginTop: 8 }}>{current!.time}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, padding: 16 }}>
        <button
          onClick={() => startEdit(current!)}
          style={{ flex: 1, background: "#f5b73f", color: "#000", border: "none", borderRadius: 12, padding: "14px 0", fontWeight: 700, fontSize: 15, cursor: "pointer" }}
        >
          EDITAR
        </button>
        <button
          onClick={() => approve(current!.id)}
          style={{ flex: 1, background: "#34d17b", color: "#000", border: "none", borderRadius: 12, padding: "14px 0", fontWeight: 700, fontSize: 15, cursor: "pointer" }}
        >
          APROBAR
        </button>
      </div>

      {draft && (
        <div style={{ padding: "0 16px 16px" }}>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            style={{ width: "100%", background: "#14161d", color: "#f2f3f7", border: "1px solid #3d3a6e", borderRadius: 12, padding: 12, fontSize: 15 }}
          />
          <button
            onClick={() => saveEdit(current!.id)}
            style={{ width: "100%", marginTop: 8, background: "#f5b73f", color: "#000", border: "none", borderRadius: 12, padding: "14px 0", fontWeight: 700, cursor: "pointer" }}
          >
            GUARDAR Y ENVIAR
          </button>
        </div>
      )}
    </div>
  );
}
