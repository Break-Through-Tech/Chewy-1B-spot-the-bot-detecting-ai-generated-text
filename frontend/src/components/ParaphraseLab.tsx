"use client";

import { useState } from "react";
import {
  paraphraseSamples,
  type ParaphraseLevel,
} from "@/data/paraphraseSamples";
import { domainRobustness } from "@/data/domainRobustness";

const levels = [
  { value: 0, label: "Original" },
  { value: 1, label: "Light" },
  { value: 2, label: "Heavy" },
] as const;

const domains = [
  { value: "reddit_eli5", label: "Reddit ELI5" },
  { value: "finance", label: "Finance" },
  { value: "medicine", label: "Medicine" },
  { value: "open_qa", label: "Open Q&A" },
  { value: "wiki_csai", label: "Computer Science & AI" },
];

const selectClassName =
  "w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 bg-no-repeat py-3 pl-4 pr-12 text-sm font-bold text-gray-900";

const selectChevron = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundPosition: "right 1rem center",
  backgroundSize: "1rem",
};

type TransformOptions = {
  vocabulary: boolean;
  sentenceLength: boolean;
  sentenceStructure: boolean;
};

type LivePrediction = {
  prediction: "AI" | "Human";
  ai_score: number;
};

const transformationOptions: {
  key: keyof TransformOptions;
  label: string;
  description: string;
}[] = [
  {
    key: "vocabulary",
    label: "Vocabulary substitutions",
    description: "Use context-appropriate synonyms and alternative phrases.",
  },
  {
    key: "sentenceLength",
    label: "Sentence length changes",
    description: "Split longer sentences or combine shorter ones.",
  },
  {
    key: "sentenceStructure",
    label: "Sentence restructuring",
    description: "Rearrange sentence structure while preserving meaning.",
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getErrorMessage(payload: unknown, fallback: string): string {
  if (
    isRecord(payload) &&
    typeof payload.error === "string" &&
    payload.error.trim()
  ) {
    return payload.error;
  }
  return fallback;
}

async function postJson(url: string, body: unknown): Promise<unknown> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("The service returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(payload, "The request failed."));
  }

  return payload;
}

function readGeneratedText(payload: unknown): string {
  if (
    isRecord(payload) &&
    typeof payload.text === "string" &&
    payload.text.trim()
  ) {
    return payload.text;
  }
  throw new Error("The paraphrasing service returned no passage.");
}

function readPrediction(payload: unknown): LivePrediction {
  if (
    isRecord(payload) &&
    (payload.prediction === "AI" || payload.prediction === "Human") &&
    typeof payload.ai_score === "number" &&
    Number.isFinite(payload.ai_score) &&
    payload.ai_score >= 0 &&
    payload.ai_score <= 1
  ) {
    return {
      prediction: payload.prediction,
      ai_score: payload.ai_score,
    };
  }
  throw new Error("The detector returned an invalid prediction.");
}

export default function ParaphraseLab() {
  const [selectedId, setSelectedId] = useState(paraphraseSamples[0].id);
  const [referenceLevel, setReferenceLevel] = useState<ParaphraseLevel>(0);
  const [selectedDomain, setSelectedDomain] = useState(
    paraphraseSamples[0].source
  );
  const [sourceText, setSourceText] = useState(
    paraphraseSamples[0].variants[0].text
  );
  const [intensity, setIntensity] = useState(50);
  const [transformations, setTransformations] = useState<TransformOptions>({
    vocabulary: true,
    sentenceLength: true,
    sentenceStructure: false,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [livePrediction, setLivePrediction] = useState<LivePrediction | null>(
    null
  );
  const [generationError, setGenerationError] = useState("");
  const domainStats =
    domainRobustness[selectedDomain as keyof typeof domainRobustness];
  
  const filteredSamples = paraphraseSamples.filter(
    (item) => item.source === selectedDomain
  );

  const sample =
    paraphraseSamples.find((item) => item.id === selectedId) ??
    paraphraseSamples[0];

  // Current passage and prediction data.
  const current = sample.variants[referenceLevel];

  const isAI = current.prediction >= 1;

  const prediction = isAI ? "AI-generated" : "Human-written";

  const confidence = isAI ? current.ai_score : 1 - current.ai_score;

  const aiPercentage = (current.ai_score * 100).toFixed(1);

  const confidencePercentage = (confidence * 100).toFixed(1);

  const originalScore = sample.variants[0].ai_score;

  const scoreChange = (current.ai_score - originalScore) * 100;

  function changeLevel(value: ParaphraseLevel) {
    setReferenceLevel(value);
  }

  function clearLiveResult() {
    setGeneratedText(null);
    setLivePrediction(null);
    setGenerationError("");
  }

  function changeSample(id: string) {
    const nextSample =
      paraphraseSamples.find((item) => item.id === id) ?? paraphraseSamples[0];
    setSelectedId(id);
    setReferenceLevel(0);
    setSourceText(nextSample.variants[0].text);
    clearLiveResult();
  }

  function changeDomain(domain: string) {
    setSelectedDomain(domain);
  
    const firstSample = paraphraseSamples.find(
      (item) => item.source === domain
    );
  
    if (firstSample) {
      changeSample(firstSample.id);
    }
  }

  function changeTransformation(
    key: keyof TransformOptions,
    enabled: boolean
  ) {
    setTransformations((currentOptions) => ({
      ...currentOptions,
      [key]: enabled,
    }));
    clearLiveResult();
  }

  async function generateAndScore() {
    if (!sourceText.trim()) {
      setGenerationError("Enter a passage to paraphrase.");
      return;
    }

    clearLiveResult();
    setIsGenerating(true);

    try {
      const generated = await postJson("/api/paraphrase", {
        text: sourceText,
        intensity,
        transformations,
      });
      const resultText = readGeneratedText(generated);
      setGeneratedText(resultText);

      const prediction = await postJson("/api/predict", { text: resultText });
      setLivePrediction(readPrediction(prediction));
    } catch (error) {
      setGenerationError(
        error instanceof Error ? error.message : "Unable to process passage."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section id="paraphrase-lab">
      {/* Section heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Paraphrase Lab</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          Choose how a passage changes, generate a paraphrase, and see how the
          detector scores it.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 text-gray-900 sm:p-6">
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div className="min-w-0">
            {/* Domain selector */}
          <label
            htmlFor="paraphrase-domain"
            className="mb-2 block text-xs font-semibold uppercase tracking-widest text-gray-500"
>
              Choose a domain
            </label>

            <select
              id="paraphrase-domain"
              value={selectedDomain}
              disabled={isGenerating}
              onChange={(e) => changeDomain(e.target.value)}
              className={`mb-5 ${selectClassName}`}
              style={selectChevron}
            >
              {domains.map((domain) => (
                <option key={domain.value} value={domain.value}>
                  {domain.label}
                </option>
              ))}
            </select>

            {/* Sample selector */}
            <label
              htmlFor="paraphrase-sample"
              className="mb-2 block text-sm font-medium"
            >
              Choose an experiment
            </label>

            <select
              id="paraphrase-sample"
              value={selectedId}
              disabled={isGenerating}
              onChange={(e) => changeSample(e.target.value)}
              className={selectClassName}
              style={selectChevron}
            >
              {filteredSamples.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>

            <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <h3 className="text-sm font-semibold">Live paraphrasing</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Edit the source passage, select transformations, and generate a
                new version to score.
              </p>

              <label
                htmlFor="paraphrase-source"
                className="mb-2 mt-5 block text-sm font-medium"
              >
                Source passage
              </label>
              <textarea
                id="paraphrase-source"
                value={sourceText}
                disabled={isGenerating}
                maxLength={20000}
                rows={7}
                onChange={(event) => {
                  setSourceText(event.target.value);
                  clearLiveResult();
                }}
                className="w-full resize-y rounded-xl border border-gray-200 bg-white p-3 text-sm leading-6 text-gray-800 focus:border-[#415CF2] focus:outline-none focus:ring-2 focus:ring-[#415CF2]/20"
              />
              <p className="mt-1 text-right text-xs tabular-nums text-gray-500">
                {sourceText.length.toLocaleString()} / 20,000 characters
              </p>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="live-paraphrase-intensity"
                    className="text-sm font-semibold"
                  >
                    Transformation intensity
                  </label>
                  <output
                    htmlFor="live-paraphrase-intensity"
                    className="text-sm font-semibold tabular-nums text-[#415CF2]"
                  >
                    {intensity}%
                  </output>
                </div>
                <input
                  id="live-paraphrase-intensity"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={intensity}
                  disabled={isGenerating}
                  aria-valuetext={`${intensity}% transformation intensity`}
                  onChange={(event) => {
                    setIntensity(Number(event.target.value));
                    clearLiveResult();
                  }}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#415CF2]"
                  style={{
                    background: `linear-gradient(to right, #445EF8 0%, #445EF8 ${intensity}%, #e5e7eb ${intensity}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-xs text-gray-500">
                  <span>Subtle</span>
                  <span>Strong</span>
                </div>
              </div>

              <fieldset className="mt-5">
                <legend className="text-sm font-semibold">
                  Transformation types
                </legend>
                <div className="mt-2 space-y-2">
                  {transformationOptions.map((option) => (
                    <label
                      key={option.key}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 bg-white p-3"
                    >
                      <input
                        type="checkbox"
                        checked={transformations[option.key]}
                        disabled={isGenerating}
                        onChange={(event) =>
                          changeTransformation(
                            option.key,
                            event.target.checked
                          )
                        }
                        className="mt-0.5 size-4 accent-[#415CF2]"
                      />
                      <span>
                        <span className="block text-sm font-medium">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">
                          {option.description}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <button
                type="button"
                onClick={generateAndScore}
                disabled={isGenerating || !sourceText.trim()}
                className="mt-5 w-full rounded-xl bg-[#415CF2] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#344bd3] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isGenerating ? "Generating and scoring..." : "Generate & score"}
              </button>

              {generationError && (
                <p className="mt-3 text-sm text-red-700" role="alert">
                  {generationError}
                </p>
              )}
            </div>

            {generatedText && (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                  <h3 className="text-sm font-semibold">Generated passage</h3>
                  <p
                    aria-live="polite"
                    className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-700"
                  >
                    {generatedText}
                  </p>
                </div>

                {livePrediction && (
                  <div
                    aria-live="polite"
                    className={`rounded-xl border p-4 ${
                      livePrediction.prediction === "AI"
                        ? "border-blue-100 bg-[#8D9CF2]/10"
                        : "border-lime-100 bg-[#DEF244]/15"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Live detector prediction
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="font-semibold">
                        {livePrediction.prediction === "AI"
                          ? "AI-generated"
                          : "Human-written"}
                      </span>
                      <span className="text-xl font-bold tabular-nums">
                        {(livePrediction.ai_score * 100).toFixed(1)}% AI score
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label="Live AI score"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={livePrediction.ai_score * 100}
                      className="mt-3 h-2 overflow-hidden rounded-full bg-white"
                    >
                      <div
                        className="h-full rounded-full bg-[#415CF2]"
                        style={{
                          width: `${livePrediction.ai_score * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 border-t border-gray-200 pt-6">
              <h3 className="text-sm font-semibold">
                Saved evaluation reference
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Fixed examples for comparison; the live result above is
                generated and scored for your selected transformations.
              </p>
              <div className="mt-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="paraphrase-level"
                  className="text-sm font-medium"
                >
                  Reference condition
                </label>
                  <span className="text-sm font-semibold text-[#415CF2]">
                    {current.label}
                  </span>
                </div>
                <input
                  id="paraphrase-level"
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={referenceLevel}
                  aria-valuetext={`${current.label} saved evaluation`}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    changeLevel(value <= 0 ? 0 : value >= 2 ? 2 : 1);
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full accent-[#415CF2]"
                  style={{
                    background: `linear-gradient(to right, #445EF8 0%, #445EF8 ${referenceLevel * 50}%, #e5e7eb ${referenceLevel * 50}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {levels.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => changeLevel(item.value)}
                      aria-pressed={referenceLevel === item.value}
                      className={`text-xs leading-snug transition-colors ${
                        item.value === 0
                          ? "text-left"
                          : item.value === 2
                            ? "text-right"
                            : "text-center"
                      } ${
                        referenceLevel === item.value
                          ? "font-semibold text-[#415CF2]"
                          : "text-gray-400 hover:text-gray-700"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {current.label} reference passage
                </span>
                <p
                  aria-live="polite"
                  className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-700"
                >
                  {current.text}
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            {/* Live prediction card */}
            <div
              aria-live="polite"
              className={`rounded-xl border p-5 transition-colors duration-300 ${
                isAI
                  ? "border-blue-50 bg-[#8D9CF2]/10"
                  : "border-lime-50 bg-[#DEF244]/15"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Saved reference prediction
                  </p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                    {prediction}
                  </h3>
                </div>

                <div className="text-right">
                  <p className="mt-5 text-3xl font-bold tabular-nums">
                    {aiPercentage}%
                  </p>
                </div>
              </div>

              {/* AI score meter */}
              <div
                role="progressbar"
                aria-label="AI score"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={current.ai_score * 100}
                className="mt-5 h-2.5 overflow-hidden rounded-full bg-white"
              >
                <div
                  className="h-full rounded-full bg-[#415CF2] transition-all duration-500"
                  style={{
                    width: `${current.ai_score * 100}%`,
                  }}
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-900/10 pt-4">
                <span className="text-sm text-gray-600">Model confidence</span>
                <span className="font-semibold tabular-nums">
                  {confidencePercentage}%
                </span>
              </div>

              <div
                className={`mt-3 flex items-center justify-between gap-3 ${
                  referenceLevel === 0 ? "invisible" : ""
                }`}
                aria-hidden={referenceLevel === 0}
              >
                <span className="text-sm text-gray-600">
                  AI score change from original
                </span>
                <span className="font-semibold tabular-nums">
                  {scoreChange > 0 ? "+" : ""}
                  {scoreChange.toFixed(1)} pp
                </span>
              </div>
            </div>

            {/* Comparison chart */}
            <ScoreChart
              variants={sample.variants}
              activeLevel={referenceLevel}
              onChangeLevel={changeLevel}
            />
            <div className="mt-6 border-t border-gray-200 pt-6">
              <h3 className="font-semibold">Domain-level robustness</h3>

                <p className="mt-1 text-xs text-gray-500">
                  See how often the model correctly identified AI-written text across {domainStats.sample_count} examples in this topic.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { label: "Original", value: domainStats.original },
                    { label: "Light", value: domainStats.light },
                    { label: "Heavy", value: domainStats.heavy },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="rounded-xl border border-gray-200 bg-gray-50 p-3"
                    >
                      <p className="text-xs text-gray-500">{label}</p>

                      <p className="mt-1 text-xl font-bold tabular-nums">
                        {(value * 100).toFixed(1)}%
                      </p>
                    </div>
                  ))}
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ScoreChartProps = {
  variants: (typeof paraphraseSamples)[number]["variants"];
  activeLevel: ParaphraseLevel;
  onChangeLevel: (level: ParaphraseLevel) => void;
};

function ScoreChart({
  variants,
  activeLevel,
  onChangeLevel,
}: ScoreChartProps) {
  return (
    <div className="mt-6 border-t border-gray-200 pt-6">
      <h3 className="font-semibold">AI score comparison</h3>
      <div className="relative mt-10">
        {/* 50% classification threshold */}
        <div className="pointer-events-none absolute left-0 right-0 top-1/2 z-10 border-t border-dashed border-gray-400">
          <span className="absolute -top-5 right-0 text-[10px] text-gray-500">
            50% threshold
          </span>
        </div>

        {/* Three discrete data points */}
        <div className="grid h-44 grid-cols-3 items-end gap-5 px-3">
          {variants.map((variant) => {
            const percentage = variant.ai_score * 100;
            const active = activeLevel === variant.level;

            return (
              <button
                key={variant.level}
                type="button"
                onClick={() => onChangeLevel(variant.level)}
                aria-pressed={active}
                aria-label={`${variant.label}: ${percentage.toFixed(1)}% AI score`}
                className="group relative flex h-full flex-col justify-end"
              >
                <div
                  className={`relative w-full rounded-t-lg transition-all duration-300 ${
                    active
                      ? "bg-[#445EF8]"
                      : "bg-[#8D9CF2] group-hover:bg-[#8D9CF2]/80"
                  }`}
                  style={{
                    height: `${percentage}%`,
                  }}
                >
                  <span className="absolute inset-x-0 -top-5 text-center text-xs font-semibold tabular-nums">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        {["Original", "Light", "Heavy"].map((label, index) => (
          <span
            key={label}
            className={
              activeLevel === index
                ? "font-semibold text-blue-900"
                : "text-gray-500"
            }
          >
            {label}
          </span>
        ))}
      </div>
    </div>
    
  );
}
