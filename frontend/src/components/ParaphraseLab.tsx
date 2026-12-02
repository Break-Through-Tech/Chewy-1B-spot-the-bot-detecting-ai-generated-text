"use client";

import { useState } from "react";
import {
  paraphraseSamples,
  type ParaphraseLevel,
} from "@/data/paraphraseSamples";
import { domainRobustness } from "@/data/domainRobustness";

const levels = [
  { value: 0, label: "Original" },
  { value: 1, label: "Lightly paraphrased" },
  { value: 2, label: "Heavily paraphrased" },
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

export default function ParaphraseLab() {
  const [selectedId, setSelectedId] = useState(paraphraseSamples[0].id);
  const [level, setLevel] = useState<ParaphraseLevel>(0);
  const [selectedDomain, setSelectedDomain] = useState(
    paraphraseSamples[0].source
  );
  const domainStats =
    domainRobustness[selectedDomain as keyof typeof domainRobustness];
  
  const filteredSamples = paraphraseSamples.filter(
    (item) => item.source === selectedDomain
  );

  const sample =
    paraphraseSamples.find((item) => item.id === selectedId) ??
    paraphraseSamples[0];

  // Current passage and prediction data.
  const current = sample.variants[level];

  const isAI = current.prediction >= 1;

  const prediction = isAI ? "AI-generated" : "Human-written";

  const confidence = isAI ? current.ai_score : 1 - current.ai_score;

  const aiPercentage = (current.ai_score * 100).toFixed(1);

  const confidencePercentage = (confidence * 100).toFixed(1);

  const originalScore = sample.variants[0].ai_score;

  const scoreChange = (current.ai_score - originalScore) * 100;

  function changeLevel(value: ParaphraseLevel) {
    setLevel(value);
  }

  function changeSample(id: string) {
    setSelectedId(id);
    setLevel(0);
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

  return (
    <section id="paraphrase-lab">
      {/* Section heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Paraphrase Lab</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          Same meaning. Different words. Explore how different levels of
          paraphrasing affect the model.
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

            {/* Three-position slider */}
            <div className="mt-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <label
                  htmlFor="paraphrase-level"
                  className="text-sm font-semibold"
                >
                  Paraphrasing level
                </label>
              </div>

              <input
                id="paraphrase-level"
                type="range"
                min={0}
                max={2}
                step={1}
                value={level}
                aria-valuetext={current.label}
                onChange={(e) =>
                  changeLevel(Number(e.target.value) as ParaphraseLevel)
                }
                className="h-2 w-full cursor-pointer appearance-none rounded-full accent-[#415CF2]"
                style={{
                  background: `linear-gradient(to right, #445EF8 0%, #445EF8 ${level * 50}%, #e5e7eb ${level * 50}%, #e5e7eb 100%)`,
                }}
              />

              {/* Clickable slider labels */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {levels.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => changeLevel(item.value)}
                    aria-pressed={level === item.value}
                    className={`text-xs leading-snug transition-colors ${
                      item.value === 0
                        ? "text-left"
                        : item.value === 2
                          ? "text-right"
                          : "text-center"
                    } ${
                      level === item.value
                        ? "font-semibold text-[#415CF2]"
                        : "text-gray-400 hover:text-gray-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Passage card */}
            <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                {current.label} passage
              </span>
              <p
                aria-live="polite"
                className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-700"
              >
                {current.text}
              </p>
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
                    Model prediction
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
                  level === 0 ? "invisible" : ""
                }`}
                aria-hidden={level === 0}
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
              activeLevel={level}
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
