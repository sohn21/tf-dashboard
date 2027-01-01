import { Card } from "@/components/dashboard/Card";
import type { Mirae } from "@/lib/types";

// 2027-01-02: 한국 우량주 적정 가격 — 표시 전용. 계산은 mirae scripts/fair_value.py,
// 내보내기는 tf_project export_public.mirae_summary(). 로컬 브리핑 §20 과 같은 데이터.
const won = (v: number) => Math.round(v).toLocaleString();
const VERDICT: Record<string, string> = { "많이 쌈": "delta-good", 쌈: "delta-good", 비쌈: "delta-critical" };
const TREND: Record<string, [string, string]> = { 좋아짐: ["▲", "delta-good"], 나빠짐: ["▼", "delta-critical"] };
const right = { textAlign: "right" as const };

export function MiraeCard({ data }: { data?: Mirae | null }) {
  if (!data || data.rows.length === 0) return <p className="ink-muted">데이터 없음</p>;
  const cnt = (["많이 쌈", "쌈", "보통", "비쌈"] as const)
    .map((v) => [v, data.rows.filter((x) => x.verdict === v).length] as const)
    .filter(([, n]) => n > 0)
    .map(([v, n]) => `${v} ${n}`)
    .join(" · ");
  return (
    <Card title={`${data.rows.length}개 회사 · ${cnt}`}>
      <div className="label-sm ink-muted" style={{ marginBottom: 8 }}>
        주가 {data.priceDate} · 실적 {data.quarter} · 관찰용이며 매수 추천이 아닙니다. 성장을 거의 쳐주지 않는 엄격한 계산이라
        가격 자체보다 순위로 봅니다. 싸도 수익성이 ▼이면 더 나빠지는 중일 수 있습니다.
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>회사</th>
              <th>업종</th>
              <th style={right}>주가</th>
              <th style={right}>보수적</th>
              <th style={right}>기준</th>
              <th style={right}>낙관적</th>
              <th>판단</th>
              <th>ROE 2년 전 → 최근</th>
              <th style={right}>PER</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((x) => {
              const [mark, cls] = TREND[x.roe_trend] ?? ["–", "ink-muted"];
              return (
                <tr key={x.code}>
                  <td>
                    <b>{x.name}</b> <span className="label-sm ink-muted">{x.code}</span>
                  </td>
                  <td className="label-sm">{x.industry}</td>
                  <td className="tabular" style={right}>{won(x.close)}</td>
                  <td className="tabular" style={right}>{won(x.lo)}</td>
                  <td className="tabular" style={right}><b>{won(x.mid)}</b></td>
                  <td className="tabular" style={right}>{won(x.hi)}</td>
                  <td><b className={VERDICT[x.verdict]}>{x.verdict}</b></td>
                  <td className="tabular">
                    {x.roe_base.toFixed(0)}% → {x.roe_ttm.toFixed(0)}% <span className={cls}>{mark} {x.roe_trend}</span>
                  </td>
                  <td className="tabular" style={right}>{x.per == null ? "—" : x.per.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
