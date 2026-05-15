import { useState } from "react";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import LoadingPanel from "./components/LoadingPanel";
import ResultPanel from "./components/ResultPanel";
import ErrorState from "./components/ErrorState";
import { SYSTEM_PROMPT } from "./data/systemPrompt";
import { CACHED_RESPONSE } from "./data/cachedResponse";
import { reconstructRecipe } from "./utils/api";

export default function App() {
  const [appState, setAppState] = useState("input");
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [cachedResult, setCachedResult] = useState(null);
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_ANTHROPIC_API_KEY || "");

  async function handleReconstruct() {
    setAppState("loading");
    setError(null);
    try {
      const data = await reconstructRecipe(apiKey, SYSTEM_PROMPT, inputText);
      if (!data.error) {
        setCachedResult(data);
        setResult(data);
        setAppState("result");
      }
    } catch (err) {
      setError(err.message);
      setAppState("error");
    }
  }

  function handleTryAnother() {
    setAppState("input");
    setInputText("");
    setResult(null);
  }

  function handleRetry() {
    handleReconstruct();
  }

  function handleShowCached() {
    setResult(cachedResult || CACHED_RESPONSE);
    setAppState("result");
  }

  return (
    <div className="min-h-screen bg-bg relative">
      <div className="h-1 bg-gradient-to-r from-terracotta-dark via-terracotta to-terracotta-light" />
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <Header />

        {appState === "input" && (
          <InputPanel
            inputText={inputText}
            onInputChange={setInputText}
            onReconstruct={handleReconstruct}
            apiKey={apiKey}
            onApiKeyChange={setApiKey}
          />
        )}

        {appState === "loading" && (
          <LoadingPanel inputText={inputText} />
        )}

        {appState === "result" && result && !result._raw && (
          <ResultPanel result={result} onTryAnother={handleTryAnother} />
        )}

        {appState === "result" && result && result._raw && (
          <div className="max-w-4xl mx-auto mt-8">
            <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm">
              <pre className="font-arabic text-[15px] leading-relaxed whitespace-pre-wrap" dir="rtl">
                {result.text}
              </pre>
            </div>
            <div className="flex justify-center mt-8">
              <button
                type="button"
                onClick={handleTryAnother}
                className="px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta hover:text-terracotta transition-all duration-200 cursor-pointer"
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
            onShowCached={handleShowCached}
            hasCached={cachedResult !== null || true}
          />
        )}
      </div>
    </div>
  );
}
