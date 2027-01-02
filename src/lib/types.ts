export type Regime =
  | "Confirmed Uptrend"
  | "Uptrend Resumed"
  | "Uptrend Under Pressure"
  | "Rally Attempt"
  | "Correction";

export type RegimeStatus = "good" | "warning" | "serious" | "critical";

export interface Summary {
  nav: number;
  cash: number;
  nPositions: number;
  candidatesPassed: number;
  regime: Regime;
  regimeStatus: RegimeStatus;
  maxExposurePct: number | null;
  newEntriesPerWeek: number | string | null;
  nRunners: number;
  nPyramided: number;
  nTrimmed: number;
}

export interface RegimeHistoryPoint {
  date: string;
  regime: Regime;
}

export interface NavPoint {
  date: string;
  nav: number;
  spy?: number;
  qqq?: number;
  tqqq?: number;
  gld?: number;
  "btc-usd"?: number;
  samsung?: number;
  skhynix?: number;
  gncenergy?: number;
}

export interface CandlePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface BenchmarkReturn {
  label: string;
  returnPct: number;
  excessPct: number;
}

export interface BacktestSummary {
  startDate: string;
  endDate: string;
  totalReturnPct: number;
  mddPct: number;
  nTrades: number;
  winRatePct: number;
  benchmarks: BenchmarkReturn[];
}

export interface MarketBreadth {
  above50emaPct: number | null;
  netNewHighs: number | null;
  universeCount: number | null;
}

export interface SentimentMetrics {
  vix: number | null;
  vixLabel: string;
  concentrationGap: number | null;
  concentrationLabel: string;
  breadthStrongPct: number | null;
  breadthStrongLabel: string;
  fearGreedScore: number | null;
  fearGreedLabel: string;
  cnnFearGreedScore: number | null;
  cnnFearGreedLabel: string;
}

export interface DistributionRally {
  spxDistributionDays: number;
  spxRallyDays: number;
  ndxDistributionDays: number;
  ndxRallyDays: number;
}

export interface DaTrendPoint {
  date: string;
  gspcDd: number;
  ixicDd: number;
  gspcRd: number;
  ixicRd: number;
}

export interface PhaseCounts {
  "4plus": number;
  "4": number;
  "5plus": number;
  "5": number;
  "3": number;
  "2": number;
  "1": number;
  "6": number;
  "7": number;
  "0": number;
}

export interface PhasePoint {
  date: string;
  universe: number;
  counts: PhaseCounts;
  regime?: string | null; // §02 차트 배경 밴드용(있는 날만, 2026-07-22부터)
  breadthPct?: number | null; // §02 브레쓰 오버레이 선용
}

export interface PhaseTrend {
  points: PhasePoint[];
  greenPct: number;
  agingPct: number;
}

export interface ThemeLeadershipPoint {
  date: string;
  nLeading: number;
  nTotal: number;
}

// 2026-11-12: 같은 기간 ETF 누적수익률(첫 날짜=0%, 표시 전용). 이전 KV blob엔 없을 수 있음.
export interface ThemeCompareSeries {
  ticker: string;
  pcts: (number | null)[];
}

export interface ThemeLeadership {
  points: ThemeLeadershipPoint[];
  bandLo: number;
  bandHi: number;
  compare?: ThemeCompareSeries[];
}

// RS 라인이 252일 신고가를 갱신했지만 주가 자체는 아직 52주 신고가가 아닌 종목(added
// 2026-08-25) — NewHighLowRow에는 안 잡히는 조기 후보군. tfbook/추세추종_투자전략_리포트.pdf
// §5.2의 "RS Leading" 개념.
export interface RsLeadingRow {
  ticker: string;
  sector: string;
  industry: string;
  close: number;
  rsRating: number;
  mtrState: number | null;
}

// 다음 리더 추적(Stalking, added 2026-08-26) — G0-G4 게이트와 무관한 사전추적 스코어러.
// RS 70~89(아직 리더 아님) 구간에서 stalkingScore(RS_norm 35%+AD 25%+Passes 20%+
// EarlyZone 20%)로 채점, 등급 S/A/B/C. 서브지표 자체는 SCHEMA.md 설계원칙에 따라 미노출.
export type StalkingGrade = "S" | "A" | "B" | "C";

export interface StalkingRow {
  ticker: string;
  sector: string;
  industry: string;
  close: number;
  rsRating: number;
  stalkingScore: number;
  stalkingGrade: StalkingGrade;
}

// Stalking 졸업(리더 등극, added 2026-08-26) — 과거 Stalking 후보풀(RS 70~89)에 있던
// 종목이 RS Rating 90+ 로 올라오면 기록. 매수 게이트/스코어와 무관한 참고용 배지.
export interface StalkingGraduatedRow {
  ticker: string;
  firstTrackedDate: string;
  lastTrackedDate: string;
  peakGrade: StalkingGrade;
  trackedRsEntry: number;
  graduatedDate: string;
  graduatedRs: number;
  daysTracked: number;
}

// 오늘의 발화 테마(Catalyst + Sustain, added 2026-08-26) — 일간 테마 점화/소멸 상태머신.
// theme_leading(지속형 다일 플래그)과 무관한 별개 지표. 발화 = 당일 industry 평균등락률
// 상위 8개 중 floor(평균≥1.0% 또는 lead≥8%) 통과분. sustain은 전일 대비 상태전이.
export interface CatalystTopMember {
  ticker: string;
  returnPct: number;
}

export interface CatalystIgnitedRow {
  industry: string;
  sector: string;
  avgReturnPct: number;
  leadTicker: string;
  leadReturnPct: number;
  leadRs: number;
  memberCount: number;
  upCount: number;
  cascade: boolean;
  streak: number;
  badge: string;
  reIgnited: boolean;
  topMembers: CatalystTopMember[];
}

export interface CatalystData {
  date: string;
  ignited: CatalystIgnitedRow[];
  weakened: string[];
}

export interface NewHighLowRow {
  kind: "신고가" | "신저가";
  ticker: string;
  sector: string;
  industry: string;
  close: number;
  rsRating: number;
  extensionPct200sma: number | null;
}

export interface GateFunnelRow {
  key: string;
  label: string;
  count: number;
  total: number;
}

export const GATE_KEYS = ["G0", "G1", "G2", "G3", "G4"] as const;
export type GateKey = (typeof GATE_KEYS)[number];

export interface CompanyOverview {
  businessSummary: string | null;
  trailingPE: number | null;
  forwardPE: number | null;
  debtToEquityPct: number | null;
  dividendYieldPct: number | null;
  totalRevenue: number | null;
  grossMarginsPct: number | null;
  freeCashflow: number | null;
  compRating: number | null;
}

export interface CandidateRow {
  ticker: string;
  sector: string;
  industry: string;
  close: number;
  marketCap: number | null;
  score: number;
  mtrState: number | null;
  mtrAccelerating: boolean;
  adRating: string | null;
  rvol: number | null;
  baseLabel: string | null;
  patternName: string | null;
  gates: Record<GateKey, boolean>;
  passed: boolean;
  held?: boolean; // §05: 코어/래더/래칫 중 보유 중
  nPass?: number; // 통과한 게이트 수 (gates 정렬용)
  // 옵셔널(2026-11-11): 전역 게이트(G0/G0b) 공통 미충족일 때 그것을 뺀 고유 게이트 통과 수 / phase
  nPassIdio?: number;
  phase?: string | null;
  newHigh52w: boolean;
  // 옵셔널(2026-08-25, generatedAt 마이그레이션 패턴과 동일): RS Leading — 이 필드가
  // 추가되기 전에 쓰인 KV blob엔 없을 수 있음
  rsLeading?: boolean;
  high52w: number | null;
  // 옵셔널(2026-12-05): 200일선 대비 이격(%). ≥100 이면 '2배↑' 과열 경고 배지(표시 전용)
  extensionPct200sma?: number | null;
  // 옵셔널(2026-08-13, generatedAt 마이그레이션 패턴과 동일): 이 필드가 추가되기 전에 쓰인
  // KV blob엔 없을 수 있음. display-only 참고자료(게이트/스코어 미반영)
  overview?: CompanyOverview | null;
}

export interface SectorChip {
  sym: string;
  phase: string;
  rs: number;
  accel: boolean;
}

export interface SectorRow {
  sector: string;
  industry: string;
  count: number;
  avgRs: number;
  avgScore: number;
  leading: boolean;
  passed: number;
  chips?: SectorChip[] | null; // §04 개별 종목 칩 (RS 상위 ~12개 업종만)
  chipsMore?: number;
}

export interface SectorBandCounts {
  strong: number;
  watch: number;
  mid: number;
  weak: number;
  strongThreshold: number;
  concernThreshold: number;
  weakThreshold: number;
}

export interface IndexRsRow {
  label: string;
  rs: number;
}

// 옵셔널(2026-11-11 §09): 보유종목 현재/진입 시점 phase·패턴 — 이 필드 전에 쓰인 KV blob엔 없음
export interface HoldingPhasePattern {
  phase?: string | null;
  entryPhase?: string | null;
  pattern?: string | null;
  entryPattern?: string | null;
}

export type HoldingStatusCat = "critical" | "review" | "protect" | "normal";

export interface HoldingRow extends HoldingPhasePattern {
  ticker: string;
  entryPx: number;
  lastClose: number;
  gainPct: number;
  currentStopPct: number;
  isRunner: boolean;
  pyramided: boolean;
  climaxTrimmed: boolean;
  spark: number[];
  // 옵셔널(2026-08-08): 이 필드들이 추가되기 전에 쓰인 KV blob엔 없을 수 있음 — 다음 일일
  // export 전까지는 undefined로 온다(generatedAt 필드 때와 같은 마이그레이션 패턴, SCHEMA.md 참고)
  stopDistPct?: number;
  statusCat?: HoldingStatusCat;
  lockTier?: number | null;
  isBe?: boolean;
  // 옵셔널(2026-08-12, 같은 마이그레이션 이유): 진입 시점 투자금액(원가)
  entryValue?: number;
  // 옵셔널(2026-08-13, 같은 마이그레이션 이유): CandidateRow.overview와 동일 소스/형태 —
  // 보유종목 표 아래에도 같은 기업개요/재무 요약 카드를 보여주기 위해 추가
  sector?: string | null;
  industry?: string | null;
  overview?: CompanyOverview | null;
  // 옵셔널(2026-08-27, §09 확장): 보유일수 / 비중% / 사유 텍스트
  daysHeld?: number | null;
  weightPct?: number | null;
  reason?: string;
  // 옵셔널(2026-08-28, §09 확장): 이번 실행(run_date)에 신규 편입된 종목이면 true
  isNewEntry?: boolean;
}

// §09 이번 실행 청산 종목 — 보유 표엔 없는 종목이라 표 아래에 별도로 표시(2026-08-28)
export interface HoldingsExitRow {
  ticker: string;
  exitDate: string;
  entryPx: number;
  exitPx: number;
  pnlPct: number | null;
  reason: string;
}

export interface HoldingsCounts {
  critical: number;
  review: number;
  protect: number;
  normal: number;
}

export interface TradeRow {
  ticker: string;
  entryDate: string;
  exitDate: string;
  entryPx: number;
  exitPx: number;
  pnlPct: number;
  reason: string;
}

// 래더 계좌(구 "세트2") 타입 — 2026-08-12: 타입명 + KV 스키마 필드명("set2"→"ladder") 모두 정리
export interface LadderHoldingRow extends HoldingPhasePattern {
  ticker: string;
  entryPx: number;
  lastClose: number;
  gainPct: number;
  currentStopPct: number;
  trimStage: number;
  spark: number[];
  // 옵셔널(2026-08-08, core account HoldingRow와 같은 마이그레이션 이유) — lockTier/isBe는
  // 래더엔 없음(LOCK_TIERS 없이 -8%→+8% 단일 락이라 개념이 안 맞음, SCHEMA.md 참고)
  stopDistPct?: number;
  statusCat?: HoldingStatusCat;
  // 옵셔널(2026-08-12, 같은 마이그레이션 이유): 진입 시점 투자금액(원가)
  entryValue?: number;
  // 옵셔널(2026-08-13, HoldingRow와 동일 마이그레이션 이유/형태)
  sector?: string | null;
  industry?: string | null;
  overview?: CompanyOverview | null;
  // 옵셔널(2026-08-28): run_date 에 편입된 종목이면 true
  isNewEntry?: boolean;
}

export interface LadderExitReasonRow {
  reason: string;
  count: number;
  avgPnlPct: number;
}

export interface LadderBacktestSummary extends BacktestSummary {
  exitReasons: LadderExitReasonRow[];
}

export interface LadderData {
  nav: number;
  cash: number;
  nPositions: number;
  navHistory: NavPoint[];
  holdings: LadderHoldingRow[];
  // 옵셔널(2026-08-28): 이번 실행 청산 종목
  holdingsExits?: HoldingsExitRow[] | null;
  recentTrades: TradeRow[];
  backtest: LadderBacktestSummary | null;
  alphaDecay: AlphaDecay;
}

// 래칫 계좌(§14-C Lock 래칫, 2026-08-20 추가) — 코어·래더와 별도인 세 번째 라이브 계좌.
// 래더와 달리 부분매도가 없어 trimStage 대신 maxGainPct/isRunner를 노출한다.
export interface RatchetHoldingRow extends HoldingPhasePattern {
  ticker: string;
  entryPx: number;
  lastClose: number;
  gainPct: number;
  currentStopPct: number;
  maxGainPct: number;
  isRunner: boolean;
  spark: number[];
  stopDistPct?: number;
  statusCat?: HoldingStatusCat;
  entryValue?: number;
  sector?: string | null;
  industry?: string | null;
  overview?: CompanyOverview | null;
  // 옵셔널(2026-08-28): run_date 에 편입된 종목이면 true
  isNewEntry?: boolean;
}

export interface RatchetExitReasonRow {
  reason: string;
  count: number;
  avgPnlPct: number;
}

export interface RatchetBacktestSummary extends BacktestSummary {
  exitReasons: RatchetExitReasonRow[];
}

export interface RatchetData {
  nav: number;
  cash: number;
  nPositions: number;
  navHistory: NavPoint[];
  holdings: RatchetHoldingRow[];
  // 옵셔널(2026-08-28): 이번 실행 청산 종목
  holdingsExits?: HoldingsExitRow[] | null;
  recentTrades: TradeRow[];
  backtest: RatchetBacktestSummary | null;
  alphaDecay: AlphaDecay;
}

// momentum_jt (Jegadeesh & Titman 1993) 재현 백테스트 — 2026-08-28. 라이브 계좌 아님.
// research/momentum_jt/backtest.py 가 만든 results/summary.json 을 그대로 전달.
export interface MomentumJtPortfolio {
  key: string;
  label: string;
  endValue: number;
  cagrPct: number;
  mddPct: number;
  sharpe: number;
  annVolPct: number;
  winMonthPct: number;
  poolEwCagrPct: number;
  poolEwEndValue: number;
  lastRebalance: string;
  lastPicks: string[];
}

export interface MomentumJtBenchmark {
  key: string;
  label: string;
  endValue: number;
  cagrPct: number;
  mddPct: number;
}

export interface MomentumJtLiveAccount {
  key: string;
  nav: number;
  returnPct: number;
  nPositions: number;
  holdings: string[];
  navHistory: Array<{ date: string; nav: number }>;
}

export interface MomentumJtLive {
  startDate: string | null;
  seed: number;
  lastRebalance: string | null;
  asOf: string | null;
  accounts: MomentumJtLiveAccount[];
}

export interface MomentumJt {
  generatedAt: string;
  period: { start: string; end: string; months: number; years: number };
  seed: number;
  costBpsOneWay: number;
  lookbackMonths: number;
  topN: number;
  holdMonths: number;
  note: string;
  portfolios: MomentumJtPortfolio[];
  benchmarks: MomentumJtBenchmark[];
  equityCurveYearly: Array<Record<string, number | string>>;
  // 옵셔널(2026-08-28): 라이브 페이퍼 계좌(2026-09-01~)
  live?: MomentumJtLive | null;
}

// 3층 노출도(added 2026-08-26, /briefing 전용) — 우리 시스템은 원본처럼 lo~hi 밴드가 아니라
// REGIME_TABLE 기준 단일 상한값. L1(레짐) → 섹터가드 → 테마가드 순으로 깎은 최종값.
export interface Exposure {
  l1MaxPct: number;
  finalMaxPct: number;
  cutPct: number;
  sectorOk: boolean;
  themeOk: boolean;
}

// FTD(팔로우스루데이) — §01 표시 전용, 레짐 판정엔 미반영(§12-G 백테스트에서 승격 기각).
export interface Ftd {
  valid: boolean | null;
  daysAgo: number | null;
}

// §01 지수·자산 카드 — S&P/나스닥/러셀(분배일) + 비트코인/금/환율. 전일종가 대비 당일 등락률.
export interface MarketMetric {
  label: string;
  chgPct: number | null;
  level: number | null;
  levelPrefix: string;
  dd: number | null;
}

// 보호 룰(BE·LOCK 래칫 + O'Neill 8주룰, added 2026-08-26) — portfolio.py 상수 그대로 노출
// (계산 아님, 값 자체가 바뀌면 프론트도 자동 반영되게 하드코딩하지 않음).
export interface LockTier {
  gainPct: number;
  lockPct: number;
}

export interface ProtectionRules {
  lockTiers: LockTier[];
  oneillTriggerBdays: number;
  oneillThresholdPct: number;
  oneillHoldBdays: number;
}

// 섹터/테마 로테이션 리본(added 2026-08-26, /briefing 전용) — exposure.py:sector_theme_scores()
// 가 매일 쌓는 히스토리. dates가 짧을수록(2026-08-26부터 축적 시작) 초반엔 얇은 띠 1~2칸뿐 —
// 프론트는 dates 길이에 맞춰서만 그리고, 데이터가 느는 대로 자동으로 넓어진다.
export interface RotationThemeRow {
  name: string;
  scores: (number | null)[]; // dates와 같은 길이, 인덱스로 매칭 — 2026-11-11부터 소표본 보정 점수
  // 옵셔널(2026-11-11 리본 강화): 이 필드 전에 쓰인 KV blob엔 없음
  sector?: string | null;
  rank?: number;
  ewScore?: number | null;
  todayRank?: number | null;
  raw?: (number | null)[];
  bayesRs?: (number | null)[];
  rsMean?: (number | null)[];
  delta1w?: (number | null)[];
  n?: (number | null)[];
  members?: { sym: string; rs: number | null; phase: string | null }[];
  nMembers?: number;
}

export interface RibbonMeta {
  leading: number;
  strong: number;
  mid: number;
  priorK: number;
  rankDays: number;
  halfLife: number;
  nIndustries: number;
  leadingToday: number;
}

export interface RotationSectorRow {
  name: string;
  score: number;
}

export interface Rotation {
  dates: string[];
  themes: RotationThemeRow[];
  sectors: RotationSectorRow[];
  themeStrongThreshold: number;
  themeConcernThreshold: number;
  sectorStrongThreshold: number;
  sectorConcernThreshold: number;
  ribbon?: RibbonMeta;
}

// StockEasy(국내주식 모멘텀 사이드 프로젝트, added 2026-08-26, /briefing 12번 섹션 전용) —
// tf_project와 별개 저장소(/Users/sohn/work/stockeasy, non-git)의 KR 래더+스크리너 데이터.
// 원본 11개 섹션엔 없는 이 저장소 자체 추가.
export interface StockEasyPosition {
  code: string;
  name: string | null;
  market: string | null;
  sector: string | null;
  entryPx: number | null;
  lastClose: number | null;
  gainPct: number | null;
  currentStopPct: number | null;
}

export interface StockEasyCandidate {
  rank: number | null;
  name: string | null;
  sector: string | null;
  status: string | null;
  pctToHigh: number | null;
}

// StockEasy 미국주식 — 2026-08-27 stockeasy 저장소에 추가된 US 파이프라인(시드 $10,000/4종목 균등).
export interface StockEasyUsPosition {
  ticker: string | null;
  name: string | null;
  sector: string | null;
  entryPx: number | null;
  lastClose: number | null;
  gainPct: number | null;
  currentStopPct: number | null;
}

export interface StockEasyUsCandidate {
  ticker: string | null;
  name: string | null;
  sector: string | null;
  rs: number | null;
  price: number | null;
  signals: string[];
  pass: boolean;
}

// StockEasy 시장 여건(FTD 진입 게이트 + 분할 매수 입력, 2026-11-11) — 스탁이지 "지금 여건" 카드.
// allow=false 면 신규 진입 차단, 아니면 maxPositions 종목까지 보유.
export interface StockEasyMarketRow {
  key: string;
  name: string;
  missing: boolean;
  status?: string | null;
  exposureRaw?: string | null;
  distributionDays?: number | null;
  rallyDay?: string | null;
  lastFTD?: string | null;
  allow: boolean;
  maxPositions: number;
}

export interface StockEasyMarketCondition {
  date: string | null;
  markets: StockEasyMarketRow[];
  blocked: { name: string | null; reason: string | null }[];
  blockedDate: string | null;
}

// StockEasy 오늘의 주도주·업종 — 표시 전용(래더 진입 규칙과 무관). 2026-11-14.
export interface StockEasyLeaderStock {
  name: string | null;
  chg: string | null;
  star: boolean;
  starDays: number | null;
}

export interface StockEasyLeaderGroup {
  kind: string;
  name: string | null;
  chg: string | null;
  value: string | null;
  days: number;
  stocks: StockEasyLeaderStock[];
}

export interface StockEasyLeaders {
  date: string | null;
  history: number;
  groups: StockEasyLeaderGroup[];
  screenOverlap: {
    code: string;
    name: string | null;
    market: string | null;
    status: string | null;
    rs: number | null;
    screened: boolean;
    star: boolean;
    in: string[];
  }[];
}

export interface StockEasyUs {
  seed: number;
  cash: number | null;
  nav: number | null;
  returnPct: number | null;
  nPositions?: number;
  nClosed?: number;
  closedWinRatePct?: number | null;
  closedAvgPnlPct?: number | null;
  benchmarkIndex: string;
  benchmark: Record<string, number>;
  positions: StockEasyUsPosition[];
  candidates: StockEasyUsCandidate[];
  marketCondition?: StockEasyMarketCondition | null;
}

// 교차검증 — StockEasy 미국 스크리너 후보 vs 전략실(코어) 픽. /briefing 05번 아래 표 전용.
export interface StockEasyCrossCheckRow {
  ticker: string | null;
  name: string | null;
  sector: string | null;
  rs: number | null;
  status: {
    kind: "passed" | "held" | "failed" | "untracked" | "none";
    label: string;
    detail: string | null;
  };
}

export interface StockEasyCrossCheck {
  stockeasyDate: string | null;
  tfDate: string | null;
  overlapTickers: string[];
  rows: StockEasyCrossCheckRow[];
}

export interface StockEasy {
  seed?: number;
  cash?: number | null;
  nav?: number | null;
  returnPct?: number | null;
  nPositions?: number;
  nClosed?: number;
  closedWinRatePct?: number | null;
  closedAvgPnlPct?: number | null;
  benchmark: Record<string, number>;
  positions: StockEasyPosition[];
  candidates: StockEasyCandidate[];
  marketCondition?: StockEasyMarketCondition | null;
  leaders?: StockEasyLeaders | null;
  us?: StockEasyUs | null;
  usCrossCheck?: StockEasyCrossCheck | null;
}

export interface AlphaDecay {
  reliable: boolean;
  overallWinRate: number | null;
  recentWinRate: number | null;
  decayPp: number | null;
  status: string;
  nOverall: number;
  nRecent: number;
  profitFactor: number | null;
  avgPnlPct?: number | null;
  avgWinPct?: number | null;
  avgLossPct?: number | null;
}

export interface DashboardData {
  generatedAt: string;
  signalsDate: string;
  summary: Summary;
  regimeHistory: RegimeHistoryPoint[];
  navHistory: NavPoint[];
  // 옵셔널(2026-08-12, generatedAt 마이그레이션 패턴과 동일): 이 필드가 추가되기 전에 쓰인
  // KV blob엔 없을 수 있음
  benchmarkCandles?: Record<string, CandlePoint[]>;
  breadth: MarketBreadth | null;
  sentiment: SentimentMetrics | null;
  distributionRally: DistributionRally | null;
  daTrend: DaTrendPoint[];
  phaseTrend: PhaseTrend | null;
  themeLeadership: ThemeLeadership | null;
  newHighsLows: NewHighLowRow[];
  // 옵셔널(2026-08-25, generatedAt 마이그레이션 패턴과 동일): 이 필드가 추가되기 전에 쓰인
  // KV blob엔 없을 수 있음
  rsLeading?: RsLeadingRow[];
  stalking?: StalkingRow[];
  stalkingGraduated?: StalkingGraduatedRow[];
  catalyst?: CatalystData | null;
  gateFunnel: GateFunnelRow[];
  candidates: CandidateRow[];
  // 옵셔널(2026-11-11): 브리핑 §06용 게이트수 정렬 상위(유니버스 전체 기준) + 전역 게이트 폴백
  candidatesByGates?: CandidateRow[];
  globalGatesOff?: string[];
  idioFullCount?: number;
  sectorBreakdown: SectorRow[];
  sectorBandCounts?: SectorBandCounts | null;
  indexRs: IndexRsRow[];
  holdings: HoldingRow[];
  holdingsCounts?: HoldingsCounts | null;
  // 옵셔널(2026-08-28): 이번 실행 청산 종목 리스트
  holdingsExits?: HoldingsExitRow[] | null;
  recentTrades: TradeRow[];
  alphaDecay: AlphaDecay;
  // 옵셔널(2026-08-26, /briefing 전용 필드): 이전 KV blob엔 없을 수 있음
  exposure?: Exposure | null;
  ftd?: Ftd | null;
  marketMetrics?: MarketMetric[] | null;
  protectionRules?: ProtectionRules | null;
  rotation?: Rotation | null;
  stockeasy?: StockEasy | null;
  ladder: LadderData | null;
  ratchet: RatchetData | null;
  // 옵셔널(2026-08-28): J&T 1993 재현 백테스트(라이브 아님)
  momentumJt?: MomentumJt | null;
  gapStress?: GapStress | null;
  rebase?: Rebase | null;
  anchorLedger?: AnchorLedger | null;
  liveVsBacktest?: LiveVsBacktest | null;
  cyclical?: Cyclical | null;
  weeklyReview?: WeeklyReview | null;
  mirae?: Mirae | null;
}

// 2027-01-02: 한국 우량주 적정 가격(mirae, 표시 전용). 이전 KV blob엔 없음.
export interface MiraeRow {
  code: string;
  name: string;
  industry: string;
  grade: string;
  close: number;
  lo: number;
  mid: number;
  hi: number;
  ratio: number;
  verdict: "많이 쌈" | "쌈" | "보통" | "비쌈";
  roe_base: number;
  roe_ttm: number;
  roe_trend: "좋아짐" | "비슷" | "나빠짐";
  per: number | null;
  pbr: number | null;
}
export interface Mirae {
  priceDate: string;
  quarter: string;
  r: number;
  rows: MiraeRow[];
  paper?: MiraePaper | null;
}
// 가상 계좌(규칙 매매, 월 1회). 규칙은 mirae scripts/paper.py.
export interface MiraePaper {
  date: string;
  start: string;
  startCash: number;
  nav: number;
  cashPct: number;
  retPct: number;
  kospiPct: number;
  mddPct: number;
  lastRebalance: string | null;
  // A 엄격형 · B 가치가중형 · C 똑같이 담기 비교(2027-01-02)
  compare?: { key: string; label: string; n: number; nav: number; retPct: number; mddPct: number; cashPct: number }[];
  holdings: { code: string; name: string; shares: number; avg: number; close: number; weightPct: number; pnlPct: number }[];
  trades: { date: string; name: string; side: "BUY" | "SELL"; reason: string; shares: number; price: number }[];
}

// 2026-12-05: 주간 회고(3계좌 주간 손익·종목 기여·청산·진입·다음 일정, 표시 전용). 이전 KV blob엔 없음.
export interface WeeklyContrib {
  ticker: string;
  pnl: number;
  contribPct: number;
}
export interface WeeklyAccount {
  name: string;
  navStart: number;
  navEnd: number;
  weekPct: number | null;
  monthPct: number | null;
  totalPct: number | null;
  cashPct: number | null;
  nPositions: number;
  contrib: WeeklyContrib[];
}
// 2026-12-05: 손절 미끄러짐(누적) — 손절선(진입가 대비 %) − 실제 청산 손익, %p. 양수 = 선보다 더 잃음.
export interface WeeklySlippage {
  accounts: { name: string; n: number; avgSlip: number | null; medSlip: number | null; maxSlip: number | null; overWarn: number }[];
  warnPctp: number;
  worst: { account: string; ticker: string; date: string; linePct: number; pnlPct: number; slipPct: number }[];
}

export interface WeeklyReview {
  start: string;
  end: string;
  accounts: WeeklyAccount[];
  bench: { name: string; weekPct: number | null }[];
  exits: { account: string; ticker: string; date: string; reason: string; reasonLabel?: string; pnlPct: number; bigLoss: boolean;
    stopLinePct?: number | null; slipPct?: number | null }[];
  entries: { account: string; ticker: string; date: string; entryPx: number }[];
  upcoming: { date: string; kind: string; text: string }[];
  nextEarnings: { ticker: string; accounts: string[]; date: string | null }[];
  bigLossPct: number;
  slippage?: WeeklySlippage;
}

// 2026-11-13: cycleVI 시클리컬 요약(한국 가치투자, 월간·표시 전용). 이전 KV blob엔 없음.
export interface CyclicalIndustry {
  industry: string;
  stage: string | null;
  loss_pct: number | null;
  turn: number;
  op_q_trough_quarter: string | null;
  op_q_last: number | null;
  ship_yoy: number | null;
}
export interface CyclicalCandidate {
  code: string;
  name: string;
  industry: string;
  tier?: string | null;
  mcap_eok: number | null;
  debt_eok?: number | null;
  q_op_recent: string | null;
  psr_now: number | null;
  peak_ev_yield?: number | null; // 2026-11-17: EV = 시총 + 이자부채 − 현금·단기금융자산
  cash_eok?: number | null;
  ev_neg?: boolean | null; // EV ≤ 0 (순현금 > 시총+빚) — peak_ev_yield 는 null, 정렬 맨 위
  red_flags: string | null;
  watch_note?: string | null;
  report_line?: string | null; // 2026-11-14: 리포트 판단·목표가 한 줄(cycleVI watchlist.json report, 표시 전용)
  to_sell_start_pct?: number | null;
  value_type?: string | null; // 2026-12-02: 가치주 유형(자산/수익/시클리컬/미판정, 사람이 정함)
  type_reason?: string | null;
  supply?: string | null; // 2026-12-31: 업계 공급 변화 판정 한 줄(cycleVI watchlist.json, 표시 전용)
  // 2026-12-04: 10년 수익 패턴·레버리지(cycleVI cycle_profile.py), 표시 전용
  pattern?: string | null;
  loss_years_10y?: number | null;
  y10_years?: number | null;
  q4_only_loss?: number | null;
  comove?: number | null;
  fixed_ratio?: number | null;
  contrib?: number | null;
  insider_level?: string | null;
  insider_text?: string | null;
}
// 2026-11-14: 전체 경기 국면(통계청 선행·동행 순환변동치 4국면 근사)
export interface CyclicalMacro {
  month: string;
  leading: number;
  coincident: number;
  phase: string;
  now: string;
  since: string;
  note: string;
  hint: string;
}

// 2026-11-17: /cyclevi 페이지용 시클리컬 보드 전체(별도 KV 키 cyclevi:latest). 행은 cycleVI build_board.py 그대로.
export interface CycleviMacroRow { month: string; leading: number; coincident: number; phase: string }
export interface CycleviSeries { group: string; series: string; item: string; points: [string, number][] }
export interface CycleviIndustryQ { industry: string; quarter: string; op_sum_eok: number; profitable_pct: number; n: number }
export type CycleviRow = Record<string, string | number | boolean | null>;
export interface CycleviBoard {
  dataDate: string;
  macro: CycleviMacroRow[];
  industries: CycleviRow[];
  industryQ: CycleviIndustryQ[];
  series: CycleviSeries[];
  candidates: CycleviRow[];
}

export interface Cyclical {
  dataDate: string;
  industries: CyclicalIndustry[];
  topA: CyclicalCandidate[];
  watch?: CyclicalCandidate[];
  nA: number;
  macro?: CyclicalMacro | null;
  review?: CyclicalReview | null; // 2026-11-17: 관심 종목 검토 신호(표시 전용)
  paper?: CyclicalPaper | null; // 2026-11-17: cycleVI 연습계좌(사람이 정한 매매만 기록)
}

export interface CyclicalPaperHolding {
  code: string;
  name: string;
  shares: number;
  avg: number;
  close: number;
  value: number;
  pnl: number;
  pnl_pct: number;
  first: string;
  sell_start?: number | null;
  target_high?: number | null;
  to_sell_start_pct?: number | null;
  adv_mn?: number | null; // 60일 거래대금 중앙값(백만원)
  adv_mean_mn?: number | null; // 60일 거래대금 평균(백만원)
  days_to_exit?: number | null; // 하루 거래대금 20%씩이면 전량 매도에 며칠
}

export interface CyclicalPaper {
  asof: string;
  start_date: string;
  start_cash: number;
  cash: number;
  equity: number;
  nav: number;
  ret_pct: number;
  kospi_ret_pct: number;
  mdd_pct: number;
  cash_pct: number;
  realized: number;
  holdings: CyclicalPaperHolding[];
  trades: { date: string; name: string; side: string; shares: string; price: string; reason: string }[];
}

export interface CyclicalReviewRow {
  code: string;
  name: string;
  date: string | null;
  kind: string;
  level: "매도 검토" | "주의" | "매수 검토" | "참고" | string;
  text: string;
  src?: string | null;
  new?: boolean;
  value_type?: string | null; // 2026-12-08: 가치 유형(시클리컬·자산·수익·미판정) 묶음 표시
  group?: string | null;
  label?: string | null; // 2026-12-31: 쉬운 말 — 표시 등급(안 가진 종목은 "매수 보류·재검토")
  why?: string | null; // 이유
  todo?: string | null; // 다음에 확인할 것
}

// 2026-12-04: 종목별 매도 상황표 — 매도 조건(README §14-4)별 현재 위치. 표시 전용.
export interface CyclicalSellCheck {
  rule: string;
  state: "hit" | "near" | "ok" | "na" | "buy" | string;
  text: string;
  plain?: string | null; // 2026-12-31: 쉬운 말 설명
}

export interface CyclicalSellStatus {
  code: string;
  name: string;
  type?: string | null;
  value_type?: string | null; // 2026-12-08
  group?: string | null;
  overall: "매도 검토" | "매수 검토" | "주의" | "유지" | string;
  label?: string | null; // 2026-12-31: 표시용 종합
  held_shares?: number | null;
  pnl_pct?: number | null;
  report_date?: string | null;
  checks: CyclicalSellCheck[];
}

export interface CyclicalReview {
  asof: string | null;
  rows: CyclicalReviewRow[];
  status?: CyclicalSellStatus[];
}

// 2026-11-12: 보유 종목 동시 갭 하락 스트레스(표시 전용). 이전 KV blob엔 없음.
export interface GapStressAccount {
  key: string;
  label: string;
  nav: number;
  cashPct: number;
  investedPct: number;
  positions: { ticker: string; weightPct: number; industry: string | null; toStopPct: number }[];
  gaps: { gapPct: number; navImpactPct: number }[];
  stopImpactPct: number;
  topIndustry: { industry: string; weightPct: number; tickers: string[] } | null;
}

export interface GapStress {
  accounts: GapStressAccount[];
  overlap: { ticker: string; accounts: string[] }[];
}

// 2026-11-13 A-1: 전 계좌 09-01 공통 기준 성과(표시 전용). 이전 KV blob엔 없음.
export interface RebaseAccount {
  key: string;
  label: string;
  startDate: string | null;
  baseNav: number;
  nav: number;
  retSince: number;
  mddSince: number | null;
  retInception: number;
  vsSpy: number | null;
}

export interface Rebase {
  baseDate: string;
  endDate: string;
  spy: number | null;
  qqq: number | null;
  accounts: RebaseAccount[];
}

// 2026-11-13 A-2: 관찰 전용 앵커 원장 요약(tf_project anchor_ledger.summary_for_export).
export interface AnchorStat {
  n: number;
  avg: number;
  med: number;
  win: number;
  avgA: number | null;
}

export interface AnchorTypeRow {
  n: number;
  status: { strong: number; working: number; failed: number };
  expired: number;
  r5: AnchorStat | null;
  r20: AnchorStat | null;
  r60: AnchorStat | null;
  lead?: { r5: AnchorStat | null; r20: AnchorStat | null; r60: AnchorStat | null };
  member?: { r5: AnchorStat | null; r20: AnchorStat | null; r60: AnchorStat | null };
}

export interface AnchorControl {
  days: number;
  avg: number;
  win: number;
  avgA: number | null;
}

export interface AnchorRecent {
  date: string;
  type: string;
  sym: string;
  streak: number;
  role: string | null;
  accounts: string[] | null;
  ret: number | null;
  alpha: number | null;
  r5: number | null;
  r20: number | null;
  peak: number | null;
  trough: number | null;
  bd: number | null;
  status: string | null;
  expired: boolean;
}

export interface AnchorLedger {
  updated: string | null;
  firstDay: string | null;
  lastDay: string | null;
  nDays: number;
  nAnchors: number;
  types: { key: string; label: string; rule: string }[];
  stats: {
    byType: Record<string, AnchorTypeRow>;
    control: Partial<Record<"r5" | "r20" | "r60", AnchorControl>>;
    overlap: Record<string, { events: number; r5: AnchorStat | null; r20: AnchorStat | null }>;
  };
  rules: string[];
  omitted: string[];
  recent: AnchorRecent[];
}

// 2026-11-13: 라이브 ↔ 백테스트 일치도(월간, 관찰 전용). tf_project paper_trader/live_vs_backtest.py
export interface LvbSide {
  entry_date: string;
  entry_px: number;
  exit_date: string | null;
  exit_px: number | null;
  pnl_pct: number;
  reason: string;
  open: boolean;
}

export interface LvbTrade {
  kind: "match_exact" | "match_diff" | "live_only" | "bt_only";
  ticker: string;
  live: LvbSide | null;
  bt: LvbSide | null;
  manual: boolean;
}

export interface LvbAccount {
  label: string;
  nav: {
    startDate: string | null;
    endDate: string | null;
    nDays: number;
    liveRet: number;
    btRet: number;
    gap: number;
    liveMdd: number;
    btMdd: number;
    dailyCorr: number | null;
    series: { d: string; live: number; bt: number }[];
  };
  counts: { matchExact: number; matchDiff: number; liveOnly: number; btOnly: number; manual: number };
  matchRate: number | null;
  trades: LvbTrade[];
}

export interface LiveVsBacktest {
  generatedAt: string;
  runDate: string;
  accounts: Record<string, LvbAccount>;
  history: ({ runDate: string } & Record<string, unknown>)[];
}
