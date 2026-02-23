import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import {
  Eye,
  Edit3,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Mic,
  Bot,
  PhoneCall,
} from "lucide-react";

interface Comment {
  user: string;
  text: string;
  date: string;
}

interface Ticket {
  id: string;
  customerName: string;
  productName: string;
  issueDescription: string;
  status: "pending" | "processing" | "resolved" | "cancelled";
  createdAt: string;
  lastUpdate: string;
  views: number;
  adminRemarks?: string;
  comments: Comment[];
}

export function CustomerService() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [newTicket, setNewTicket] = useState({
    customerName: "",
    productName: "",
    issueDescription: "",
  });
  const [role, setRole] = useState<"guest" | "user" | "admin">("guest");
  const [login, setLogin] = useState({ username: "", password: "" });
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [newComment, setNewComment] = useState<{ [key: string]: string }>({});
  const [aiPrompt, setAiPrompt] = useState("");
  const [isListening, setIsListening] = useState(false);

  // --- Load from cookies ---
  useEffect(() => {
    const savedTickets = Cookies.get("tickets");
    const savedRole = Cookies.get("role");
    const savedComments = Cookies.get("newComment");
    const savedAiPrompt = Cookies.get("aiPrompt");
    const savedEditingTicket = Cookies.get("editingTicket");

    if (savedTickets) setTickets(JSON.parse(savedTickets));
    if (savedRole) setRole(savedRole as any);
    if (savedComments) setNewComment(JSON.parse(savedComments));
    if (savedAiPrompt) setAiPrompt(savedAiPrompt);
    if (savedEditingTicket) setEditingTicket(JSON.parse(savedEditingTicket));
  }, []);

  // --- Save all state to cookies ---
  useEffect(() => {
    Cookies.set("tickets", JSON.stringify(tickets), { expires: 7 });
    Cookies.set("role", role, { expires: 7 });
    Cookies.set("newComment", JSON.stringify(newComment), { expires: 7 });
    Cookies.set("aiPrompt", aiPrompt, { expires: 7 });
    if (editingTicket) {
      Cookies.set("editingTicket", JSON.stringify(editingTicket), { expires: 7 });
    } else {
      Cookies.remove("editingTicket");
    }
  }, [tickets, role, newComment, aiPrompt, editingTicket]);

  // --- AUTH ---
  const handleLogin = () => {
    if (login.username === "admin" && login.password === "admin123") {
      setRole("admin");
      Cookies.set("role", "admin", { expires: 7 });
    } else {
      setRole("user");
      Cookies.set("role", "user", { expires: 7 });
    }
    setLogin({ username: "", password: "" });
  };

  const handleLogout = () => {
    setRole("guest");
    Cookies.remove("role");
  };

  // --- TICKETS ---
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket: Ticket = {
      id: `TKT-${Date.now()}`,
      ...newTicket,
      status: "pending",
      createdAt: new Date().toISOString(),
      lastUpdate: new Date().toISOString(),
      views: 0,
      comments: [],
    };
    setTickets([ticket, ...tickets]);
    setNewTicket({ customerName: "", productName: "", issueDescription: "" });
  };

  const handleUpdateTicket = (id: string, updates: Partial<Ticket>) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, ...updates, lastUpdate: new Date().toISOString() }
          : t
      )
    );
    setEditingTicket(null);
  };

  const incrementView = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, views: t.views + 1 } : t))
    );
  };

  // --- COMMENTS ---
  const handleAddComment = (id: string) => {
    if (!newComment[id]) return;
    const comment: Comment = {
      user: role === "admin" ? "Admin" : "User",
      text: newComment[id],
      date: new Date().toLocaleString(),
    };
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, comments: [...t.comments, comment] } : t
      )
    );
    setNewComment((prev) => ({ ...prev, [id]: "" }));
  };

  // --- AI (Voice + Conversation) ---
  const speak = (text: string) => {
    const synth = window.speechSynthesis;
    synth.speak(new SpeechSynthesisUtterance(text));
  };

  const listen = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setAiPrompt(transcript);
      speak(`You said: ${transcript}. Should I raise a ticket for this?`);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };
  };

  const handleAiTicket = () => {
    if (!aiPrompt) return;
    const ticket: Ticket = {
      id: `TKT-${Date.now()}`,
      customerName: "AI User",
      productName: "Auto-detected",
      issueDescription: aiPrompt,
      status: "pending",
      createdAt: new Date().toISOString(),
      lastUpdate: new Date().toISOString(),
      views: 0,
      comments: [
        {
          user: "AI Assistant",
          text: "This ticket was created using voice input.",
          date: new Date().toLocaleString(),
        },
      ],
    };
    setTickets([ticket, ...tickets]);
    setAiPrompt("");
    speak("Your issue has been logged as a ticket.");
  };

  // --- AI Summarizer ---
  const autoSummarize = (ticket: Ticket): string => {
    if (ticket.issueDescription.toLowerCase().includes("refund")) {
      return `Refund request: ${ticket.customerName} wants a refund for ${ticket.productName}. Forward to billing.`;
    }
    if (ticket.issueDescription.toLowerCase().includes("error")) {
      return `Technical issue: ${ticket.customerName} reported an error in ${ticket.productName}. Forward to tech support.`;
    }
    return `General issue from ${ticket.customerName}: ${ticket.issueDescription}`;
  };

  const aiSpeak = (message: string, ticketId: string, speaker: string) => {
    const utterance = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(utterance);

    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  user: "AI Assistant",
                  text: `[To ${speaker}] ${message}`,
                  date: new Date().toLocaleString(),
                },
              ],
            }
          : t
      )
    );
  };

  // --- Backend Call Trigger ---
  const callCustomer = async (ticket: Ticket) => {
    speak(
      `Initiating a call to ${ticket.customerName} regarding ${ticket.productName}.`
    );
    try {
      const res = await fetch("http://localhost:3001/api/call-ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: "+919342869610",
          issue: ticket.issueDescription,
        }),
      });

      const data = await res.json();
      if (data.success) {
        console.log("📞 Call initiated successfully:", data.callSid);
      } else {
        console.error("❌ Call failed:", data.error);
      }
    } catch (err) {
      console.error("Call API failed", err);
    }
  };

  // --- Status Icon ---
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "processing":
        return <AlertCircle className="w-4 h-4 text-blue-500" />;
      case "resolved":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  // --- UI ---
  if (role === "guest") {
    return (
      <div className="max-w-sm mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input
          placeholder="Username"
          value={login.username}
          onChange={(e) => setLogin({ ...login, username: e.target.value })}
          className="w-full border px-3 py-2 mb-3 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={login.password}
          onChange={(e) => setLogin({ ...login, password: e.target.value })}
          className="w-full border px-3 py-2 mb-3 rounded"
        />
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center space-x-2">
          <Bot className="w-6 h-6 text-blue-600" />
          <span>Customer Service (AI Assisted)</span>
        </h1>
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Logout
        </button>
      </div>

      {/* AI Assisted Input */}
      {role === "user" && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded shadow mb-6">
          <h2 className="font-semibold mb-2">AI Assisted Ticket Raising</h2>
          <div className="flex space-x-2 mb-2">
            <input
              type="text"
              placeholder="Describe your issue..."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="flex-1 border px-3 py-2 rounded"
            />
            <button
              onClick={listen}
              className={`px-3 py-2 rounded ${
                isListening ? "bg-red-500 text-white" : "bg-gray-200"
              }`}
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={handleAiTicket}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Raise AI Ticket
          </button>
        </div>
      )}

      {/* Ticket Form */}
      {role === "user" && (
        <form
          onSubmit={handleCreateTicket}
          className="bg-white p-4 rounded shadow mb-6 space-y-3"
        >
          <h2 className="font-semibold">Create Ticket</h2>
          <input
            type="text"
            placeholder="Your Name"
            value={newTicket.customerName}
            onChange={(e) =>
              setNewTicket({ ...newTicket, customerName: e.target.value })
            }
            className="w-full border px-3 py-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Product Name"
            value={newTicket.productName}
            onChange={(e) =>
              setNewTicket({ ...newTicket, productName: e.target.value })
            }
            className="w-full border px-3 py-2 rounded"
            required
          />
          <textarea
            placeholder="Issue Description"
            value={newTicket.issueDescription}
            onChange={(e) =>
              setNewTicket({
                ...newTicket,
                issueDescription: e.target.value,
              })
            }
            className="w-full border px-3 py-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Submit Ticket
          </button>
        </form>
      )}

      {/* Tickets List */}
      <div className="bg-white rounded shadow divide-y">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-mono text-blue-600">{ticket.id}</p>
                <p>
                  {ticket.customerName} — {ticket.productName}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  {getStatusIcon(ticket.status)}
                  <span className="capitalize text-sm">{ticket.status}</span>
                </div>
                {ticket.adminRemarks && (
                  <p className="text-sm text-gray-600">
                    <strong>Admin:</strong> {ticket.adminRemarks}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => incrementView(ticket.id)}
                  className="flex items-center text-gray-600"
                >
                  <Eye className="w-5 h-5 mr-1" /> {ticket.views}
                </button>
                {role === "admin" && (
                  <button
                    onClick={() => setEditingTicket(ticket)}
                    className="text-blue-600"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Comments */}
            <div className="mt-3 pl-4 border-l">
              {ticket.comments.map((c, i) => (
                <p key={i} className="text-sm">
                  <strong>{c.user}:</strong> {c.text}{" "}
                  <span className="text-xs text-gray-500">({c.date})</span>
                </p>
              ))}
              {(role === "user" || role === "admin") && (
                <div className="flex mt-2 space-x-2">
                  <input
                    placeholder="Add comment..."
                    value={newComment[ticket.id] || ""}
                    onChange={(e) =>
                      setNewComment({
                        ...newComment,
                        [ticket.id]: e.target.value,
                      })
                    }
                    className="flex-1 border px-2 py-1 rounded"
                  />
                  <button
                    onClick={() => handleAddComment(ticket.id)}
                    className="bg-gray-200 px-3 rounded"
                  >
                    Post
                  </button>
                </div>
              )}
            </div>

            {/* AI Actions */}
            <div className="mt-2 flex space-x-2">
              <button
                onClick={() =>
                  aiSpeak(autoSummarize(ticket), ticket.id, "Admin")
                }
                className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm"
              >
                AI Speak to Admin
              </button>
              <button
                onClick={() =>
                  aiSpeak(autoSummarize(ticket), ticket.id, "Customer Care")
                }
                className="px-3 py-1 bg-purple-100 text-purple-700 rounded text-sm"
              >
                AI Speak to Customer Care
              </button>
              <button
                onClick={() => callCustomer(ticket)}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm flex items-center"
              >
                <PhoneCall className="w-4 h-4 mr-1" /> Call Customer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Admin Edit Modal */}
      {editingTicket && role === "admin" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h2 className="text-lg font-bold mb-3">
              Update Ticket {editingTicket.id}
            </h2>
            <select
              value={editingTicket.status}
              onChange={(e) =>
                setEditingTicket({
                  ...editingTicket,
                  status: e.target.value as Ticket["status"],
                })
              }
              className="w-full border px-3 py-2 rounded mb-3"
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="resolved">Resolved</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <textarea
              placeholder="Admin Remarks"
              value={editingTicket.adminRemarks || ""}
              onChange={(e) =>
                setEditingTicket({
                  ...editingTicket,
                  adminRemarks: e.target.value,
                })
              }
              className="w-full border px-3 py-2 rounded mb-4"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setEditingTicket(null)}
                className="px-4 py-2 text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  handleUpdateTicket(editingTicket.id, editingTicket)
                }
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
