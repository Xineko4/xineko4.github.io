import React, { useEffect, useState } from 'react';
import type { CaseStudyMeta, WorkGroup } from '../../data/content';
import { workGroupLabels } from '../../data/content';

interface Props {
  items: CaseStudyMeta[];
}

type FilterKey = 'all' | WorkGroup;

const GROUP_ACCENTS: Record<WorkGroup, { pill: string; metric: string; dot: string }> = {
  'ai-eval': {
    pill: 'bg-teal-50 text-teal-800 border-teal-200',
    metric: 'bg-slate-100 text-brand-navy',
    dot: 'bg-brand-teal',
  },
  'docs-quality': {
    pill: 'bg-blue-50 text-brand-accent border-blue-200',
    metric: 'bg-slate-100 text-brand-navy',
    dot: 'bg-brand-accent',
  },
  'factory-xr': {
    pill: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    metric: 'bg-slate-100 text-brand-navy',
    dot: 'bg-indigo-600',
  },
};

export default function SelectedWorkExplorer({ items }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash;
      if (h === '#work-ai-eval') {
        setActiveFilter('ai-eval');
      } else if (h === '#work-docs-quality') {
        setActiveFilter('docs-quality');
      } else if (h === '#work-factory-xr') {
        setActiveFilter('factory-xr');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const filteredItems =
    activeFilter === 'all'
      ? items
      : items.filter((item) => item.group === activeFilter);

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: 'All Work', count: items.length },
    {
      key: 'ai-eval',
      label: workGroupLabels['ai-eval'].label,
      count: items.filter((i) => i.group === 'ai-eval').length,
    },
    {
      key: 'docs-quality',
      label: workGroupLabels['docs-quality'].label,
      count: items.filter((i) => i.group === 'docs-quality').length,
    },
    {
      key: 'factory-xr',
      label: workGroupLabels['factory-xr'].label,
      count: items.filter((i) => i.group === 'factory-xr').length,
    },
  ];

  return (
    <div>
      {/* Category Sub-Menu Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-6 pb-4 border-b border-brand-border">
        {tabs.map((tab) => {
          const isActive = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveFilter(tab.key)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-accent ${
                isActive
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'bg-[#F8FAFC] text-brand-slate border border-brand-border hover:border-brand-accent hover:text-brand-navy'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                  isActive
                    ? 'bg-slate-800 text-sky-300'
                    : 'bg-white text-brand-muted border border-brand-border'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Category Description Banner (when filtered) */}
      {activeFilter !== 'all' && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-brand-border flex items-center justify-between gap-4">
          <p className="text-xs text-brand-slate">
            <strong className="text-brand-navy font-semibold">
              {workGroupLabels[activeFilter].label}:
            </strong>{' '}
            {workGroupLabels[activeFilter].description}
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="text-xs font-mono font-semibold text-brand-accent hover:underline shrink-0 cursor-pointer"
          >
            Show all ({items.length})
          </button>
        </div>
      )}

      {/* Simplified 2-Column Case Study Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((cs) => {
          const style = GROUP_ACCENTS[cs.group];
          return (
            <a
              key={cs.id}
              href={`/case-studies/${cs.slug}/`}
              className="group rounded-2xl border border-brand-border bg-[#F8FAFC] hover:bg-white p-5 transition-all hover:border-brand-accent hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Top Metadata Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${style.pill}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                    {cs.category}
                  </span>

                  <span
                    className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md ${style.metric}`}
                  >
                    {cs.metricHighlight}
                  </span>
                </div>

                {/* Simplified Concise Title */}
                <h3 className="text-base sm:text-lg font-bold text-brand-navy group-hover:text-brand-accent transition-colors leading-snug mb-2">
                  {cs.shortTitle}
                </h3>

                {/* Compact 2-Line Summary */}
                <p className="text-xs text-brand-slate leading-relaxed mb-4">
                  {cs.shortSummary}
                </p>
              </div>

              {/* Bottom Compact Domain Tags + Action */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-brand-border/80">
                <div className="flex flex-wrap gap-1.5">
                  {cs.domains.slice(0, 3).map((d) => (
                    <span
                      key={d}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white text-brand-muted border border-brand-border"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-brand-accent group-hover:translate-x-0.5 transition-transform shrink-0">
                  Study &rarr;
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
