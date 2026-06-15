import { useRef, useState, useCallback } from "react";
import { useSignOut, useUserData } from "@nhost/react";

const DG_API_KEY = import.meta.env.VITE_DEEPGRAM_API_KEY;

export default function Dashboard() {
  const { signOut } = useSignOut();
  const user = useUserData();

  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("idle");

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = useCallback(async () => {
    setStatus("connecting");
    chunksRef.current = [];

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
    } catch (err) {
      console.error("Microphone error:", err);
      setStatus("error");
      return;
    }

    const recorder = new MediaRecorder(stream, {
      mimeType: "audio/webm;codecs=opus",
    });
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = async () => {
      setStatus("transcribing");
      const blob = new Blob(chunksRef.current, { type: "audio/webm;codecs=opus" });

      try {
        const response = await fetch(
          "https://api.deepgram.com/v1/listen?punctuate=true&language=en-US",
          {
            method: "POST",
            headers: {
              Authorization: `Token ${DG_API_KEY}`,
              "Content-Type": "audio/webm",
            },
            body: blob,
          }
        );
        const data = await response.json();
        const text = data?.results?.channels?.[0]?.alternatives?.[0]?.transcript;
        if (text) setTranscript((prev) => prev + text + " ");
      } catch (err) {
        console.error("Transcription error:", err);
        setStatus("error");
        return;
      }

      setStatus("idle");
    };

    recorder.start(250);
    setIsRecording(true);
    setStatus("live");
  }, []);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setIsRecording(false);
  }, []);

  const statusColor = {
    idle: "#9ca3af",
    connecting: "#f59e0b",
    live: "#22c55e",
    transcribing: "#8b5cf6",
    error: "#ef4444",
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Transcription Dashboard</h1>
            <p style={styles.sub}>{user?.email}</p>
          </div>
          <button style={styles.btnLogout} onClick={signOut}>
            Log Out
          </button>
        </div>

        <div style={styles.controls}>
          <button
            style={isRecording ? styles.btnStop : styles.btnStart}
            onClick={isRecording ? stopRecording : startRecording}
            disabled={status === "connecting" || status === "transcribing"}
          >
            {status === "connecting"
              ? "Connecting…"
              : status === "transcribing"
              ? "Transcribing…"
              : isRecording
              ? "⏹ Stop Recording"
              : "⏺ Start Recording"}
          </button>
          <span style={{ ...styles.statusBadge, background: statusColor[status] }}>
            {status.toUpperCase()}
          </span>
        </div>

        <div style={styles.transcriptBox}>
          {transcript ? (
            <p style={styles.transcriptText}>{transcript}</p>
          ) : (
            <p style={styles.placeholder}>
              Transcript will appear here after you stop recording…
            </p>
          )}
        </div>

        {transcript && (
          <button style={styles.btnClear} onClick={() => setTranscript("")}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f9fafb",
    fontFamily: "system-ui, sans-serif",
    padding: "2rem 1rem",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: 680,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: { margin: 0, fontSize: 22, fontWeight: 700, color: "#111" },
  sub: { margin: "4px 0 0", fontSize: 13, color: "#6b7280" },
  btnLogout: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#fff",
    color: "#374151",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 14,
  },
  controls: { display: "flex", alignItems: "center", gap: 12 },
  btnStart: {
    padding: "10px 20px",
    borderRadius: 8,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
  },
  btnStop: {
    padding: "10px 20px",
    borderRadius: 8,
    border: "none",
    background: "#ef4444",
    color: "#fff",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
  },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: 20,
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.05em",
  },
  transcriptBox: {
    minHeight: 240,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: "1.25rem 1.5rem",
    overflowY: "auto",
  },
  transcriptText: {
    margin: 0,
    fontSize: 16,
    lineHeight: 1.7,
    color: "#111",
    whiteSpace: "pre-wrap",
  },
  placeholder: { margin: 0, color: "#9ca3af", fontSize: 15 },
  btnClear: {
    alignSelf: "flex-start",
    padding: "7px 16px",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#fff",
    color: "#6b7280",
    fontSize: 13,
    cursor: "pointer",
  },
};