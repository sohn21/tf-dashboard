import { mockData } from "@/lib/mockData";
import { getDashboardData } from "@/lib/kv";
import { Card } from "@/components/dashboard/Card";
import { NavChart } from "@/components/dashboard/NavChart";
import { PhaseTrendCard } from "@/components/dashboard/PhaseTrendCard";
import { SectorBreakdownTable } from "@/components/dashboard/SectorBreakdownTable";
import { CandidatesTable } from "@/components/dashboard/CandidatesTable";
import { HoldingsTable } from "@/components/dashboard/HoldingsTable";
import { GapStressCard } from "@/components/dashboard/GapStressCard";
import { RebaseCard } from "@/components/dashboard/RebaseCard";
import { AnchorLedgerCard } from "@/components/dashboard/AnchorLedgerCard";
import { LiveVsBacktestCard } from "@/components/dashboard/LiveVsBacktestCard";
import { CyclicalMacroCard } from "@/components/dashboard/CyclicalCard";
import { ThemeLeadershipCard } from "@/components/dashboard/ThemeLeadershipCard";
import { AlphaDecayCard } from "@/components/dashboard/AlphaDecayCard";
import { ExposureCard } from "@/components/briefing/ExposureCard";
import { StrongSectorsCard } from "@/components/briefing/StrongSectorsCard";
import { RiskStatsCard } from "@/components/briefing/RiskStatsCard";
import { MddChart } from "@/components/briefing/MddChart";
import { ProtectionRulesCard } from "@/components/briefing/ProtectionRulesCard";
import { RotationRibbon, RotationSectionHeader } from "@/components/briefing/RotationRibbon";
import { StockEasyCard } from "@/components/briefing/StockEasyCard";
import { StockEasyUsCard } from "@/components/briefing/StockEasyUsCard";
import { StockEasyCrossCheckCard } from "@/components/briefing/StockEasyCrossCheckCard";
import { CatalystCard } from "@/components/dashboard/CatalystCard";
import { StalkingTable } from "@/components/dashboard/StalkingTable";
import { LadderCard } from "@/components/dashboard/LadderCard";
import { RatchetCard } from "@/components/dashboard/RatchetCard";
import { MomentumJtCard } from "@/components/dashboard/MomentumJtCard";
import { TermButton } from "@/components/briefing/TermTrigger";
import { MiraeCard } from "@/components/briefing/MiraeCard";
import { WeeklyReviewCard } from "@/components/dashboard/WeeklyReviewCard";

// 친구쪽 전략실 브리핑 룩앤필을 우리 데이터로 재구현한 공개 리포트 라우트.
// [[project_briefing_html_clone]] 2026-08-26 — 원본이 11개 섹션(01 시장상태 ~ 11 테마로테이션)
// 이라는 걸 사용자가 지적한 뒤 전체 번호/제목을 원본에서 직접 대조해 채웠다(로컬 정적 버전
// paper_trader/briefing_html.py 와 동일 매핑). 이미 메인 대시보드에 있던 컴포넌트
// (PhaseTrendCard/SectorBreakdownTable/CandidatesTable/HoldingsTable/ThemeLeadershipCard/
// NavChart/AlphaDecayCard)는 그대로 재사용 — 새로 그리지 않음. 신규는 03(StrongSectorsCard)/
// 07(RiskStatsCard, Sharpe·연변동성·기간수익률·현금비중 새 계산)/08(MddChart, 낙폭추이
// 라인차트, 기존엔 스탯 숫자 하나뿐이었음)/11(RotationRibbon, 이전 세션에 이미 구현)뿐.
// 보호룰(BE·LOCK·8주룰)은 원본 11개 섹션에 없는 이 저장소 자체 추가라 번호 없이 맨 끝에 붙인다.
export default async function Briefing() {
  const live = await getDashboardData();
  const data = live ?? mockData;

  return (
    <div className="briefing-wrap">
      <div>
        <h1>Daily Briefing</h1>
        <div className="subtitle">
          생성: {data.generatedAt} · 최근 신호: {data.signalsDate}
          {!live && " · 예시 데이터 (아직 실데이터 없음)"}
        </div>
      </div>

      <div className="shead">
        <span className="snum">01</span>
        <h2 className="stitle">오늘의 시장 상태</h2>
      </div>
      <ExposureCard regime={data.summary.regime} regimeStatus={data.summary.regimeStatus} exposure={data.exposure} ftd={data.ftd} marketMetrics={data.marketMetrics} breadthPct={data.breadth?.above50emaPct} />

      <div className="shead">
        <span className="snum">02</span>
        <h2 className="stitle">베이스 분포도</h2>
      </div>
      <PhaseTrendCard data={data.phaseTrend} />

      <div className="shead">
        <span className="snum">03</span>
        <h2 className="stitle">강세 섹터</h2>
        <TermButton termKey="strongsectors" />
      </div>
      <StrongSectorsCard rotation={data.rotation} />

      <div className="shead">
        <span className="snum">04</span>
        <h2 className="stitle">세부 업종 상위</h2>
        <TermButton termKey="sectordetail" />
      </div>
      <SectorBreakdownTable rows={data.sectorBreakdown} indexRs={data.indexRs} bandCounts={data.sectorBandCounts} />

      {/* 오늘의 발화 테마 (Catalyst) — 04번과 같은 오늘자 업종 강도 블록, 길어서 기본 접힘. */}
      <details className="csec">
        <summary className="shead">
          <span className="snum">05</span>
          <span className="caret" style={{ color: "var(--text-muted)", marginLeft: 4, fontSize: 10 }}>
            ▸
          </span>
          <h2 className="stitle">오늘의 발화 테마 (Catalyst)</h2>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>클릭해서 펼치기</span>
        </summary>
        <CatalystCard data={data.catalyst} />
      </details>

      <div className="shead">
        <span className="snum">06</span>
        <h2 className="stitle">전략실 게이트 상위종목</h2>
        <TermButton termKey="candidates" />
      </div>
      <CandidatesTable
        rows={data.candidatesByGates ?? data.candidates}
        topN={15}
        sortBy="gates"
        nSignals={data.summary.candidatesPassed}
        globalGatesOff={data.globalGatesOff}
        idioFullCount={data.idioFullCount}
      />

      {/* 다음 리더 추적 (Stalking) — G0~G4 통과 전 준후보 스코어러, 길어서 기본 접힘. */}
      <details className="csec">
        <summary className="shead">
          <span className="snum">07</span>
          <span className="caret" style={{ color: "var(--text-muted)", marginLeft: 4, fontSize: 10 }}>
            ▸
          </span>
          <h2 className="stitle">다음 리더 추적 (Stalking)</h2>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>클릭해서 펼치기</span>
        </summary>
        <StalkingTable rows={data.stalking ?? []} />
      </details>

      {/* 교차검증 — StockEasy 미국 스크리너 vs 전략실. 05번 바로 아래, 번호 없이. */}
      <div className="shead" style={{ marginTop: 28 }}>
        <span className="snum">08</span>
        <h2 className="stitle">교차검증 — StockEasy 미국 스크리너 vs 전략실</h2>
      </div>
      <StockEasyCrossCheckCard data={data.stockeasy?.usCrossCheck} />

      <div className="shead">
        <span className="snum">09</span>
        <h2 className="stitle">전략실 NAV 곡선</h2>
        <TermButton termKey="navcurve" />
      </div>
      <Card>
        <NavChart data={data.navHistory} />
        {(() => {
          const h = data.navHistory;
          if (!h || h.length < 2) return null;
          const navRet = (h[h.length - 1].nav / h[0].nav - 1) * 100;
          const s0 = h[0].spy;
          const s1 = h[h.length - 1].spy;
          const spyRet = s0 != null && s1 != null ? (s1 / s0 - 1) * 100 : null;
          const alpha = spyRet != null ? navRet - spyRet : null;
          const cashPct = data.summary.nav ? (data.summary.cash / data.summary.nav) * 100 : null;
          return (
            <div style={{ marginTop: 10, fontSize: 13 }} className="ink-secondary">
              누적 수익률{" "}
              <b style={{ color: navRet >= 0 ? "var(--good)" : "var(--critical)" }}>
                {navRet >= 0 ? "+" : ""}
                {navRet.toFixed(1)}%
              </b>
              {spyRet != null && (
                <>
                  {" · SPY "}
                  <b>
                    {spyRet >= 0 ? "+" : ""}
                    {spyRet.toFixed(1)}%
                  </b>
                  {" · α "}
                  <b style={{ color: (alpha ?? 0) >= 0 ? "var(--good)" : "var(--critical)" }}>
                    {(alpha ?? 0) >= 0 ? "+" : ""}
                    {alpha!.toFixed(1)}%p
                  </b>
                </>
              )}
              {cashPct != null && (
                <>
                  {" · 현금 "}
                  <b>{cashPct.toFixed(0)}%</b>
                </>
              )}
            </div>
          );
        })()}
      </Card>

      <div className="shead">
        <span className="snum">10</span>
        <h2 className="stitle">수익 · 위험 통계</h2>
        <TermButton termKey="riskstats" />
      </div>
      <RiskStatsCard navHistory={data.navHistory} cash={data.summary.cash} nav={data.summary.nav} />
      <AlphaDecayCard data={data.alphaDecay} />

      <div className="shead">
        <span className="snum">11</span>
        <h2 className="stitle">MDD 차트</h2>
        <TermButton termKey="mddchart" />
      </div>
      <MddChart navHistory={data.navHistory} />
      <RebaseCard data={data.rebase} />

      <div className="shead">
        <span className="snum">12</span>
        <h2 className="stitle">현재 보유종목 상황</h2>
        <TermButton termKey="holdings" />
      </div>
      <HoldingsTable rows={data.holdings} counts={data.holdingsCounts} exits={data.holdingsExits} />
      <GapStressCard data={data.gapStress} />
      <AnchorLedgerCard data={data.anchorLedger} />
      <LiveVsBacktestCard data={data.liveVsBacktest} />

      <div className="shead">
        <span className="snum">13</span>
        <h2 className="stitle">Leading Theme Count</h2>
        <TermButton termKey="leadingcount" />
      </div>
      <ThemeLeadershipCard data={data.themeLeadership} />

      <RotationSectionHeader />
      <RotationRibbon rotation={data.rotation} />

      {/* 래더/래칫 보조 계좌 — 코어 전용인 06~10번과 달리 각자 카드가 없어 브리핑에서 안 보였다.
          메인 대시보드의 LadderCard/RatchetCard 를 그대로 재사용. 원본 11개에 없는 자체 추가라 번호 없이. */}
      <div className="shead" style={{ marginTop: 28 }}>
        <span className="snum">15</span>
        <h2 className="stitle">래더 계좌 (미국 주식)</h2>
      </div>
      <LadderCard data={data.ladder} />

      <div className="shead" style={{ marginTop: 28 }}>
        <span className="snum">16</span>
        <h2 className="stitle">래칫 계좌 (미국 주식)</h2>
      </div>
      <RatchetCard data={data.ratchet} />

      <div className="shead" style={{ marginTop: 28 }}>
        <span className="snum">17</span>
        <h2 className="stitle">momentum_jt (Jegadeesh &amp; Titman)</h2>
      </div>
      <MomentumJtCard data={data.momentumJt} />

      <div className="shead">
        <span className="snum">18</span>
        <h2 className="stitle">StockEasy (국내 주식)</h2>
        <TermButton termKey="stockeasy" />
      </div>
      <StockEasyCard stockeasy={data.stockeasy} />

      {/* StockEasy 미국주식 — 2026-08-27 stockeasy 저장소에 US 파이프라인 추가. 번호 없이 국내 바로 뒤. */}
      <div className="shead" style={{ marginTop: 28 }}>
        <span className="snum">19</span>
        <h2 className="stitle">
          StockEasy (미국 주식) <span className="ssub">모의투자 시드 $10,000 · 미국 래더·스크리너·S&amp;P500 RS</span>
        </h2>
      </div>
      <StockEasyUsCard us={data.stockeasy?.us} />

      <div className="shead" style={{ marginTop: 28 }}>
        <span className="snum">20</span>
        <h2 className="stitle">mirae (한국 우량주 적정 가격)</h2>
      </div>
      <MiraeCard data={data.mirae} />

      <div className="shead" style={{ marginTop: 36, borderTop: "1px dashed var(--border)", paddingTop: 20 }}>
        <span className="snum">21</span>
        <h2 className="stitle">보호 룰 (BE · LOCK · 8주룰)</h2>
        <TermButton termKey="protection" />
      </div>
      <div className="blueprint" style={{ padding: 16 }}>
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <ProtectionRulesCard rules={data.protectionRules} />
      </div>

      <div className="shead" style={{ marginTop: 36, borderTop: "1px dashed var(--border)", paddingTop: 20 }}>
        <span className="snum">22</span>
        <h2 className="stitle">전체 경기 국면 (한국)</h2>
      </div>
      <CyclicalMacroCard data={data.cyclical} />

      <div className="shead" style={{ marginTop: 36, borderTop: "1px dashed var(--border)", paddingTop: 20 }}>
        <span className="snum">23</span>
        <h2 className="stitle">주간 회고</h2>
      </div>
      <WeeklyReviewCard data={data.weeklyReview} />
    </div>
  );
}
