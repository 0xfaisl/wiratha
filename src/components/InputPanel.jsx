import { useState, useRef, useEffect } from "react";
import { EXAMPLES } from "../data/examples";

export default function InputPanel({ inputText, onInputChange, onReconstruct, apiKey, onApiKeyChange }) {
  const isDisabled = inputText.length < 20;
  const [showApiInput, setShowApiInput] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speechError, setSpeechError] = useState(null);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");
  const hasKey = apiKey.length > 0;

  useEffect(() => {
    const supported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    setSpeechSupported(supported);
  }, []);

  function toggleListening() {
    setSpeechError(null);

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "ar";
    recognition.continuous = true;
    recognition.interimResults = true;

    transcriptRef.current = inputText;

    recognition.onresult = (event) => {
      let finalTranscript = transcriptRef.current;
      let interimTranscript = "";

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          const newText = result[0].transcript;
          if (!finalTranscript.includes(newText)) {
            finalTranscript = finalTranscript
              ? finalTranscript + " " + newText
              : newText;
            transcriptRef.current = finalTranscript;
          }
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      const display = interimTranscript
        ? finalTranscript + (finalTranscript ? " " : "") + interimTranscript
        : finalTranscript;
      onInputChange(display);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === "not-allowed") {
        setSpeechError("Microphone access denied. Allow microphone in browser settings.");
      } else if (event.error === "no-speech") {
        setSpeechError("No speech detected. Try again.");
      } else if (event.error === "network") {
        setSpeechError("Network error. For best Arabic voice input, use Safari (on-device recognition).");
      } else {
        setSpeechError("Speech error: " + event.error);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch (err) {
      setSpeechError("Could not start speech recognition");
      setIsListening(false);
    }
  }

  return (
    <div className="max-w-[560px] mx-auto mt-10">
      <h2 className="font-arabic text-[32px] font-semibold text-clay-deep text-center leading-tight" dir="rtl" lang="ar">
        ماذا طبخت جدتك؟
      </h2>
      <p className="text-center text-[14px] text-text-muted mt-1.5 mb-7">
        What did your grandmother cook?
      </p>

      <div className="rounded-[14px] overflow-hidden border-[1.5px] border-border-warm bg-surface shadow-warm focus-within:border-terracotta focus-within:ring-3 focus-within:ring-terracotta/10 transition-[border-color,box-shadow] duration-250">
        <div className="sadu-accent-strip" aria-hidden="true" />
        <label htmlFor="recipe-input" className="sr-only">Describe the dish you remember in Arabic</label>
        <textarea
          id="recipe-input"
          dir="rtl"
          lang="ar"
          placeholder="صفي الطبخة اللي تتذكرينها... حتى لو ما تتذكرين كل شي"
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          className="w-full min-h-[130px] p-5 bg-transparent font-arabic text-[17px] leading-[2] text-text border-0 outline-none resize-y placeholder:text-text-muted/40"
        />
        <div className="flex items-center justify-between px-5 pb-3">
          <span className="font-mono text-[11px] text-text-muted" aria-live="polite">
            {inputText.length} / 20 min
          </span>
          {speechSupported && (
            <button
              type="button"
              onClick={toggleListening}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono min-h-[36px] transition-[background-color,color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 ${
                isListening
                  ? "bg-speculative/10 text-speculative-text border border-speculative/20 animate-pulse"
                  : "text-text-muted hover:text-terracotta-dark hover:bg-terracotta/[0.05]"
              }`}
              aria-label={isListening ? "Stop recording" : "Start voice input in Arabic"}
            >
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="5.5" y="1" width="5" height="9" rx="2.5" />
                <path d="M3 7.5a5 5 0 0 0 10 0" />
                <line x1="8" y1="12.5" x2="8" y2="15" />
                <line x1="5.5" y1="15" x2="10.5" y2="15" />
              </svg>
              {isListening ? "Recording..." : "Speak"}
            </button>
          )}
        </div>
        {speechError && (
          <p className="text-[11px] text-speculative-text mt-1 px-5 pb-2">{speechError}</p>
        )}
      </div>

      <div className="flex gap-2 justify-center flex-wrap mt-4 mb-5" role="group" aria-label="Example recipe descriptions">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            lang="ar"
            dir="rtl"
            onClick={() => onInputChange(ex.text)}
            className="min-h-[44px] px-5 py-2.5 bg-surface border border-border rounded-full font-arabic text-[13px] text-clay-deep cursor-pointer transition-[border-color,background-color,transform] duration-200 hover:border-terracotta hover:bg-terracotta/[0.04] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
          >
            {ex.label_arabic}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onReconstruct}
        disabled={isDisabled}
        aria-describedby={isDisabled ? "input-hint" : undefined}
        aria-label="Reconstruct recipe from description"
        className="w-full py-[18px] bg-terracotta-dark text-white rounded-[14px] cursor-pointer shadow-btn transition-[background-color,transform,box-shadow] duration-200 hover:bg-terracotta-darker hover:-translate-y-0.5 hover:shadow-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 active:translate-y-0 active:shadow-btn-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:shadow-none"
      >
        <span className="font-arabic text-[20px] font-semibold leading-none" lang="ar">استعد الوصفة</span>
        <span className="block text-[11px] text-white/75 mt-1 font-sans tracking-[3px] uppercase">Reconstruct Recipe</span>
      </button>

      {isDisabled && (
        <p id="input-hint" className="text-[11px] text-text-muted mt-2 text-center">
          Enter at least 20 characters to begin
        </p>
      )}

      {!isDisabled && inputText.length > 20 && !(/الأحساء|حجاز|عسير|نجد|جدة|مكة|الرياض|جازان/.test(inputText)) && (
        <p className="text-[11px] text-inferred-text mt-2 text-center animate-fade-in">
          Tip: mentioning the region or city helps accuracy
        </p>
      )}

      {showApiInput ? (
        <div className="mt-6 flex gap-2 items-center max-w-[400px] mx-auto">
          <label htmlFor="api-key" className="sr-only">Anthropic API key</label>
          <input
            id="api-key"
            type="password"
            placeholder="sk-ant-..."
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg font-mono text-xs text-text outline-none focus:border-terracotta transition-colors"
          />
          <button type="button" onClick={() => setShowApiInput(false)} className="text-xs text-text-muted hover:text-terracotta cursor-pointer">Done</button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => !hasKey && setShowApiInput(true)}
          className="fixed bottom-5 right-6 flex items-center gap-2 px-3 py-2 rounded-lg min-h-[44px] opacity-50 hover:opacity-100 transition-opacity cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
          aria-label={hasKey ? "API connected" : "Click to enter API key"}
        >
          <span className={`w-[7px] h-[7px] rounded-full ${hasKey ? "bg-confirmed shadow-[0_0_6px_rgba(34,197,94,0.4)]" : "bg-speculative"}`} aria-hidden="true" />
          <span className="font-mono text-[11px] text-text-muted tracking-[1px]">{hasKey ? "API Connected" : "API Key Missing"}</span>
        </button>
      )}
    </div>
  );
}
