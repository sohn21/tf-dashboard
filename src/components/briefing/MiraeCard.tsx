import { Card } from "@/components/dashboard/Card";
import type { Mirae, MiraePaper } from "@/lib/types";

// 2027-01-02: 한국 우량주 적정 가격 — 표시 전용. 계산은 mirae scripts/fair_value.py,
// 내보내기는 tf_project export_public.mirae_summary(). 로컬 브리핑 §20 과 같은 데이터.
const won = (v: number) => Math.round(v).toLocaleString();
const VERDICT: Record<string, string> = { "많이 쌈": "delta-good", 쌈: "delta-good", 비쌈: "delta-critical" };
const TREND: Record<string, [string, string]> = { 좋아짐: ["▲", "delta-good"], 나빠짐: ["▼", "delta-critical"] };
const right = { textAlign: "right" as const };

const sign = (v: number) => `${v > 0 ? "+" : ""}${v.toFixed(2)}%`;
const tone = (v: number) => (v > 0 ? "delta-good" : v < 0 ? "delta-critical" : "");

function Paper({ p }: { p: MiraePaper }) {
  return (
    <div style={{ marginTop: 16 }}>
      {p.compare && p.compare.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <b>가상 계좌 비교</b>{" "}
          <span className="label-sm ink-muted">A 싸고 수익성이 나빠지지 않은 회사만 · B 전부, 쌀수록 많이 · C 전부 똑같이</span>
          <div style={{ overflowX: "auto", marginTop: 6 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>계좌</th>
                  <th style={right}>평가액</th>
                  <th style={right}>수익률</th>
                  <th style={right}>코스피 대비</th>
                  <th style={right}>최대 낙폭</th>
                  <th style={right}>현금</th>
                  <th style={right}>종목</th>
                </tr>
              </thead>
              <tbody>
                {p.compare.map((c) => (
                  <tr key={c.key}>
                    <td><b>{c.label}</b></td>
                    <td className="tabular" style={right}>₩{won(c.nav)}</td>
                    <td className={`tabular ${tone(c.retPct)}`} style={right}><b>{sign(c.retPct)}</b></td>
                    <td className="tabular" style={right}>{sign(c.retPct - p.kospiPct)}p</td>
                    <td className="tabular" style={right}>{c.mddPct.toFixed(2)}%</td>
                    <td className="tabular" style={right}>{c.cashPct.toFixed(0)}%</td>
                    <td className="tabular" style={right}>{c.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <div>
        <b>A 엄격형 계좌</b> ₩{won(p.nav)} <b className={tone(p.retPct)}>{sign(p.retPct)}</b> · 코스피 {sign(p.kospiPct)} · 최대 낙폭{" "}
        {p.mddPct.toFixed(2)}% · 현금 {p.cashPct.toFixed(1)}%
      </div>
      <div className="label-sm ink-muted" style={{ margin: "2px 0 8px" }}>
        {p.start} 시작 ₩{won(p.startCash)} · 평가 {p.date} · 매달 첫 거래일 종가에만 매매
      </div>
      {p.holdings.length === 0 ? (
        <p className="ink-muted">아직 산 회사 없음</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>보유</th>
                <th style={right}>주식 수</th>
                <th style={right}>평균 매입가</th>
                <th style={right}>주가</th>
                <th style={right}>비중</th>
                <th style={right}>손익</th>
              </tr>
            </thead>
            <tbody>
              {p.holdings.map((h) => (
                <tr key={h.code}>
                  <td><b>{h.name}</b></td>
                  <td className="tabular" style={right}>{won(h.shares)}</td>
                  <td className="tabular" style={right}>{won(h.avg)}</td>
                  <td className="tabular" style={right}>{won(h.close)}</td>
                  <td className="tabular" style={right}>{h.weightPct.toFixed(1)}%</td>
                  <td className={`tabular ${tone(h.pnlPct)}`} style={right}>{sign(h.pnlPct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {p.trades.slice(0, 5).map((t, i) => (
        <div key={i} className="label-sm" style={{ marginTop: 4 }}>
          {t.date} {t.side === "BUY" ? "매수" : "매도"} <b>{t.name}</b> {won(t.shares)}주 @ {won(t.price)} — {t.reason}
        </div>
      ))}
    </div>
  );
}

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
      {data.paper && <Paper p={data.paper} />}
    </Card>
  );
}
