"use client";

import { useState } from "react";

export default function IdeologyAnalyzer() {
  const [viewpoint, setViewpoint] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!viewpoint.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are a political philosopher and ideological spectrum analyst. Map the following viewpoint, policy, or belief across ideological spectrums and explain its philosophical underpinnings.

## The Viewpoint / Policy / Belief
${viewpoint}

## Generate ALL of the following sections:

### PRECISE STATEMENT OF THE VIEWPOINT
[State the viewpoint as precisely as possible — steelmanning it to its strongest, most defensible version before analyzing it. What exactly does this position claim? What does it assume?]

### THE IDEOLOGICAL SPECTRUM MAP
[Map this viewpoint across multiple ideological dimensions. For each, show where the viewpoint sits and why:]

**ECONOMIC SPECTRUM**
[Left (collectivist, redistribution, strong state) ←→ Right (capitalist, free market, limited state)]
- Where does this fall? Show the range (e.g., center-left, libertarian-right)
- What economic assumptions does it make?

**SOCIAL / CULTURAL SPECTRUM**
[Authoritarian/traditional ←→ Liberal/progressive]
- Where does this fall?
- Does it combine progressive social views with conservative economic ones (a common pattern)?
- Or vice versa?

**GOVERNMENT ROLE SPECTRUM**
[Minimal state (night-watchman) ←→ Maximal state (comprehensive welfare/security)]
- How much government does this viewpoint require?

**GLOBAL ←→ NATIONALIST**
[Internationalist, globalist ←→ Nationalist, sovereigntist]
- Where does this fall on questions of borders, treaties, global cooperation?

**LIBERTARIAN ←→ COMMUNITARIAN**
[Individual autonomy, rights-focused ←→ Community, obligations, social cohesion]
- Where does the emphasis fall?

### PHILOSOPHICAL ROOTS & TRADITIONS
[Trace the intellectual lineage. What philosophical traditions does this viewpoint emerge from?:]
- Classical Liberalism (Locke, Smith, Mill)
- Utilitarianism (Bentham, Mill, Sidgwick)
- Marxism / Critical Theory
- Conservatism (Burke, Oakeshott, Scruton)
- Libertarianism / Austrian School
- Communitarianism
- Republicanism / Civic Humanism
- Rawlsian Liberal Equality
- Religious Natural Law traditions
- Existentialist / Postmodern自由主义
[Identify which traditions most inform this viewpoint, and how.]

### THE STRONGEST VERSION (STEELMAN)
[Present the strongest, most philosophically sophisticated version of this viewpoint. What is the most compelling case that could be made for it?]

### THE STRONGEST OBJECTIONS (STEELMAN)
[Present the strongest philosophical objections — the best arguments against this viewpoint, from the opposing traditions. What does it fail to account for? What are its blind spots?]

### KEY TENSIONS & INTERNAL CONTRADICTIONS
[Does this viewpoint have internal tensions? Does it combine premises that pull in different directions? Identify 2-3 genuine contradictions or unresolved tensions.]

### HISTORICAL EXAMPLES
[What historical movements, policies, or thinkers have embodied this viewpoint? What can we learn from those examples — successes and failures?]

### CLOSING
[A brief analytical conclusion — what is the most important thing to understand about where this viewpoint sits in the broader landscape of political philosophy?]

Use markdown. Be accurate and fair — do not editorialize or advocate.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl">⚖️</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Ideology Spectrum Analyzer
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Describe a political viewpoint or policy and receive a full mapping across ideological spectrums with philosophical explanations.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Political Viewpoint or Policy</label>
              <textarea value={viewpoint} onChange={(e) => setViewpoint(e.target.value)} placeholder="e.g. Universal healthcare should be a fundamental right. Immigration strengthens national culture. The free market is the most efficient allocator of resources. The state should intervene to correct systemic inequality..." rows={4} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all resize-none" />
            </div>

            <button onClick={handleGenerate} disabled={!viewpoint.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/50 text-amber-400 hover:from-amber-500/30 hover:to-amber-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Mapping ideological spectrum..." : "⚖️ Analyze Ideology"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">⚖️</div>
                <p className="text-gray-400 text-sm">Mapping philosophical terrain...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New analysis</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your ideological analysis will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Political Philosophy</p>
      </div>
    </div>
  );
}
