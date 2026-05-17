import { useState, useRef } from "react";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import LoadingPanel from "./components/LoadingPanel";
import ResultPanel from "./components/ResultPanel";
import RevealPanel from "./components/RevealPanel";
import ErrorState from "./components/ErrorState";
import { SYSTEM_PROMPT } from "./data/systemPrompt";
import { findCachedResponse } from "./data/cachedResponses";
import { reconstructRecipe } from "./utils/api";

export default function App() {
  const [appState, setAppState] = useState("input");
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_ANTHROPIC_API_KEY || "");
  const demoShownRef = useRef(false);

  async function handleReconstruct() {
    setAppState("loading");
    setError(null);
    demoShownRef.current = false;
    try {
      const data = await reconstructRecipe(apiKey, SYSTEM_PROMPT, inputText);
      if (demoShownRef.current) return;
      if (data.error) {
        setError(data.error);
        setAppState("error");
      } else {
        setResult(data);
        setAppState(data._raw ? "result" : "reveal");
      }
    } catch (err) {
      if (demoShownRef.current) return;
      setError(err.message);
      setAppState("error");
    }
  }

  function handleTryAnother() {
    demoShownRef.current = false;
    setAppState("input");
    setInputText("");
    setResult(null);
  }

  function handleRevealComplete() {
    setAppState("result");
  }

  function handleRetry() {
    handleReconstruct();
  }

  function handleShowDemo() {
    demoShownRef.current = true;
    setResult(findCachedResponse(inputText));
    setAppState("reveal");
  }

  function handleDemoReconstruct() {
    setAppState("loading");
    setError(null);
    setTimeout(() => {
      setResult(findCachedResponse(inputText));
      setAppState("reveal");
    }, 14000);
  }

  const isInput = appState === "input";
  const hasKey = apiKey.length > 0;

  return (
    <div className="min-h-screen bg-bg relative">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-terracotta-dark focus:text-white focus:rounded-lg focus:text-sm">
        Skip to content
      </a>

      {isInput && <div className="sadu-bg-drift" />}
      <div className="sadu-top-band relative" />

      <main id="main-content" className={`max-w-6xl mx-auto px-6 relative ${isInput ? "min-h-[calc(100vh-8px)] flex flex-col justify-center py-8" : "pb-12"}`}>
        <Header />

        {isInput && (
          <InputPanel
            inputText={inputText}
            onInputChange={setInputText}
            onReconstruct={hasKey ? handleReconstruct : handleDemoReconstruct}
            apiKey={apiKey}
            onApiKeyChange={setApiKey}
          />
        )}

        {isInput && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-[6px] opacity-25" aria-hidden="true">
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-terracotta"><polygon points="6,0 12,8 0,8" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-sand"><polygon points="6,8 12,0 0,0" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-terracotta"><polygon points="6,0 12,8 0,8" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-sand"><polygon points="6,8 12,0 0,0" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-terracotta"><polygon points="6,0 12,8 0,8" fill="currentColor"/></svg>
          </div>
        )}

        <div aria-live="polite">
          {appState === "loading" && (
            <LoadingPanel inputText={inputText} onShowDemo={handleShowDemo} />
          )}

          {appState === "reveal" && result && !result._raw && (
            <RevealPanel result={result} onComplete={handleRevealComplete} />
          )}

          {appState === "result" && result && !result._raw && (
            <ResultPanel result={result} onTryAnother={handleTryAnother} />
          )}

          {appState === "result" && result && result._raw && (
            <div className="max-w-6xl mx-auto mt-8">
              <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm">
                <pre className="font-arabic text-[15px] leading-relaxed whitespace-pre-wrap" dir="rtl" lang="ar">
                  {result.text}
                </pre>
              </div>
              <div className="flex justify-center mt-8">
                <button
                  type="button"
                  onClick={handleTryAnother}
                  className="px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta-dark hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
                >
                  Try Another
                </button>
              </div>
            </div>
          )}

          {appState === "error" && (
            <ErrorState
              message={error}
              onRetry={handleRetry}
              onShowDemo={handleShowDemo}
            />
          )}
        </div>
      </main>
    </div>
  );
}
