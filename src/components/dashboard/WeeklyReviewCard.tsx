import { Card } from "./Card";
import type { WeeklyReview } from "@/lib/types";

// 2026-12-05: 주간 회고(『투자 말고 트레이딩』 주간 회의 양식, 표시 전용). 계산은 tf_project
// paper_trader/weekly_review.build_weekly_review() — 로컬 브리핑 §22 와 같은 dict.
function Pct({ v, bold, digits = 2 }: { v: number | null; bold?: boolean; digits?: number }) {
  if (v === null || v === undefined) {
    return <td className="tabular ink-muted" style={{ textAlign: "right" }}>—</td>;
  }
  const cls = v > 0 ? "delta-good" : v < 0 ? "delta-critical" : "ink-muted";
  return (
    <td className={`tabular ${cls}`} style={{ textAlign: "right", fontWeight: bold ? 700 : undefined }}>
      {v > 0 ? "+" : ""}
      {v.toFixed(digits)}%
    </td>
  );
}

const sub = { fontSize: 13, fontWeight: 700, margin: "14px 0 6px" } as const;
const fmtUsd = (x: number) => `${x >= 0 ? "+" : "-"}$${Math.abs(x).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export function WeeklyReviewCard({ data }: { data?: WeeklyReview | null }) {
  if (!data || data.accounts.length === 0) return null;
  return (
    <Card title={`주간 회고 (${data.start} → ${data.end}, 실행일 기준 5회분)`}>
      <div style={{ overflowX: "auto" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>계좌</th>
              <th style={{ textAlign: "right" }}>NAV</th>
              <th style={{ textAlign: "right" }}>주간</th>
              <th style={{ textAlign: "right" }}>이번 달</th>
              <th style={{ textAlign: "right" }}>누적</th>
              <th style={{ textAlign: "right" }}>현금·보유</th>
            </tr>
          </thead>
          <tbody>
            {data.accounts.map((a) => (
              <tr key={a.name}>
                <td className="ink-primary">
                  <b>{a.name}</b>
                </td>
                <td className="tabular" style={{ textAlign: "right" }}>
                  ${a.navEnd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </td>
                <Pct v={a.weekPct} bold />
                <Pct v={a.monthPct} />
                <Pct v={a.totalPct} />
                <td className="tabular ink-secondary" style={{ textAlign: "right" }}>
                  {a.cashPct != null ? `${a.cashPct.toFixed(0)}%` : "—"} · {a.nPositions}종목
                </td>
              </tr>
            ))}
            {data.bench.map((b) => (
              <tr key={b.name}>
                <td className="ink-secondary">{b.name}</td>
                <td />
                <Pct v={b.weekPct} />
                <td />
                <td />
                <td />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={sub}>종목별 손익 기여</div>
      {data.accounts.map((a) => (
        <div key={a.name} style={{ margin: "4px 0", fontSize: 13 }}>
          <b>{a.name}</b> —{" "}
          {a.contrib.length === 0 ? (
            <span className="ink-muted">보유·청산 없음</span>
          ) : (
            [...a.contrib]
              .sort((x, y) => Math.abs(y.pnl) - Math.abs(x.pnl))
              .map((c) => (
                <span key={c.ticker} style={{ display: "inline-block", margin: "2px 8px 2px 0" }}>
                  {c.ticker}{" "}
                  <b className={c.pnl > 0 ? "delta-good" : c.pnl < 0 ? "delta-critical" : "ink-muted"}>
                    {c.contribPct > 0 ? "+" : ""}
                    {c.contribPct.toFixed(2)}%p
                  </b>{" "}
                  <span className="ink-muted">({fmtUsd(c.pnl)})</span>
                </span>
              ))
          )}
        </div>
      ))}

      <div style={sub}>이번 주 청산</div>
      {data.exits.length === 0 ? (
        <p className="ink-muted">이번 주 청산 없음</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>날짜</th>
                <th>계좌</th>
                <th>티커</th>
                <th>사유</th>
                <th style={{ textAlign: "right" }}>손익</th>
                <th style={{ textAlign: "right" }}>손절선 → 밀림</th>
                <th>점검</th>
              </tr>
            </thead>
            <tbody>
              {data.exits.map((e) => (
                <tr key={`${e.account}-${e.ticker}-${e.date}-${e.reason}`}>
                  <td className="tabular">{e.date}</td>
                  <td>{e.account}</td>
                  <td className="ink-primary">
                    <b>{e.ticker}</b>
                  </td>
                  <td className="ink-secondary">{e.reasonLabel ?? e.reason}</td>
                  <Pct v={e.pnlPct} />
                  {e.slipPct == null || e.stopLinePct == null ? (
                    <td className="ink-muted" style={{ textAlign: "right" }}>—</td>
                  ) : (
                    <td
                      className={`tabular ${e.slipPct >= (data.slippage?.warnPctp ?? 2) ? "delta-critical" : ""}`}
                      style={{ textAlign: "right" }}
                    >
                      {e.stopLinePct > 0 ? "+" : ""}
                      {e.stopLinePct.toFixed(1)}% → {e.slipPct > 0 ? "+" : ""}
                      {e.slipPct.toFixed(2)}%p
                    </td>
                  )}
                  <td className={e.bigLoss ? "delta-critical" : ""}>
                    {e.bigLoss ? `손절폭 초과(≤${data.bigLossPct.toFixed(0)}%)` : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={sub}>이번 주 진입</div>
      <div style={{ fontSize: 13 }}>
        {data.entries.length === 0 ? (
          <span className="ink-muted">이번 주 진입 없음</span>
        ) : (
          data.entries.map((e, i) => (
            <span key={`${e.account}-${e.ticker}-${e.date}`}>
              {i > 0 && " · "}
              {e.date.slice(5)} {e.account} <b>{e.ticker}</b> ${e.entryPx.toFixed(2)}
            </span>
          ))
        )}
      </div>

      {data.slippage && data.slippage.accounts.length > 0 && (
        <>
          <div style={sub}>손절 미끄러짐 (누적, 손절선보다 더 잃은 폭)</div>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>계좌</th>
                  <th style={{ textAlign: "right" }}>손절 건수</th>
                  <th style={{ textAlign: "right" }}>평균 밀림</th>
                  <th style={{ textAlign: "right" }}>중앙값</th>
                  <th style={{ textAlign: "right" }}>최대</th>
                  <th style={{ textAlign: "right" }}>{data.slippage.warnPctp.toFixed(0)}%p 이상</th>
                </tr>
              </thead>
              <tbody>
                {data.slippage.accounts.map((a) => (
                  <tr key={a.name}>
                    <td className="ink-primary">{a.name === "전체" ? <b>{a.name}</b> : a.name}</td>
                    <td className="tabular" style={{ textAlign: "right" }}>{a.n}</td>
                    {[a.avgSlip, a.medSlip, a.maxSlip].map((v, i) => (
                      <td key={i} className="tabular" style={{ textAlign: "right" }}>
                        {v == null ? "—" : `${v.toFixed(2)}%p`}
                      </td>
                    ))}
                    <td className="tabular" style={{ textAlign: "right" }}>{a.overWarn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.slippage.worst.length > 0 && (
            <div style={{ fontSize: 12, marginTop: 6 }}>
              가장 많이 밀린 5건:{" "}
              {data.slippage.worst
                .map((x) => `${x.account} ${x.ticker} ${x.date.slice(5)} 선 ${x.linePct.toFixed(1)}% → ${x.pnlPct.toFixed(2)}% (+${x.slipPct.toFixed(2)}%p)`)
                .join(" · ")}
            </div>
          )}
        </>
      )}

      <div style={sub}>다음 일정</div>
      {data.upcoming.length === 0 ? (
        <p className="ink-muted">2주 안 일정 없음</p>
      ) : (
        <ul style={{ margin: "4px 0 0 18px", padding: 0, fontSize: 13 }}>
          {data.upcoming.map((x) => (
            <li key={`${x.date}-${x.text}`}>
              {x.date} · {x.kind} · {x.text}
            </li>
          ))}
        </ul>
      )}
      {data.nextEarnings.length > 0 && (
        <div style={{ fontSize: 12, marginTop: 6 }}>
          보유 종목 다음 실적: {data.nextEarnings.map((x) => `${x.ticker} ${x.date ?? "미정"}`).join(" · ")}
        </div>
      )}
      <div className="ink-muted" style={{ fontSize: 12, marginTop: 10, lineHeight: 1.6 }}>
        기여 = 주초 기준가(그 전 미국 종가, 주중 진입이면 진입가) 대비 이번 주 평가·청산 손익 ÷ 주초 NAV. 나머지(비용·추가매수
        평단 차이)는 &quot;기타&quot;로 맞춤. 밀림 = 손절선 − 실제 청산 손익(종가 판정 + 갭). 손절선: core −7%(위험 레짐
        진입은 −ATR×2.8), 래더 −8%(트림 뒤 +8%), 래칫 −7%에서 최고수익 따라 올라가는 락 사다리.
      </div>
    </Card>
  );
}
