"use client";

import { useLanguage } from "@/components/language-provider";
import type { PublicObservatoryMetric } from "@/lib/database.types";

export default function ObservatoryContent({ metrics }: { metrics: PublicObservatoryMetric[] }) {
  const { t, locale } = useLanguage();
  const sortedMetrics = [...metrics].sort((a, b) => a.metric_key.localeCompare(b.metric_key));
  const maximum = Math.max(1, ...sortedMetrics.map((metric) => metric.value));

  return (
    <section className="app-section app-page">
      <div className="app-shell">
        <p className="app-kicker">{t("observatory_kicker")}</p>
        <h1 className="app-title">{t("observatory_title")}</h1>
        <p className="app-lede">{t("observatory_intro")}</p>
        <p className="app-notice">{t("observatory_source_notice")}</p>
        {sortedMetrics.length === 0 ? (
          <div className="observatory-empty">
            <h2>{t("observatory_waiting_title")}</h2>
            <p>{t("observatory_waiting_message")}</p>
          </div>
        ) : (
          <>
            <div className="observatory-chart-wrap">
              <svg aria-labelledby="observatory-chart-title observatory-chart-description" className="observatory-chart" role="img" viewBox={`0 0 760 ${Math.max(180, sortedMetrics.length * 82)}`}>
                <title id="observatory-chart-title">{t("observatory_chart_title")}</title>
                <desc id="observatory-chart-description">{t("observatory_chart_description")}</desc>
                {sortedMetrics.map((metric, index) => {
                  const y = index * 82 + 28;
                  const width = Math.max(2, (metric.value / maximum) * 430);
                  return (
                    <g key={metric.id}>
                      <text className="observatory-chart-label" x="0" y={y + 15}>{t(`observatory_metric_${metric.metric_key}`)}</text>
                      <rect className="observatory-chart-track" x="250" y={y} width="440" height="22" rx="3" />
                      <rect className="observatory-chart-bar" x="250" y={y} width={width} height="22" rx="3" />
                      <text className="observatory-chart-value" x="250" y={y + 43}>{`${metric.value.toLocaleString(locale)} ${metric.unit}`}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="observatory-source-grid">
              {sortedMetrics.map((metric) => (
                <article className="directory-card observatory-source" key={metric.id}>
                  <p className="app-kicker">{t(`observatory_metric_${metric.metric_key}`)}</p>
                  <strong>{metric.value.toLocaleString(locale)} {metric.unit}</strong>
                  <p>{t("observatory_source")}: <a href={metric.source_url} rel="noreferrer" target="_blank">{metric.source_title} ↗</a></p>
                  <time dateTime={metric.observed_on}>{t("observatory_updated")}: {new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(`${metric.observed_on}T00:00:00`))}</time>
                </article>
              ))}
            </div>
          </>
        )}
        <p className="small-note">{t("observatory_method_note")}</p>
      </div>
    </section>
  );
}
