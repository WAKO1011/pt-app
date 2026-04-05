import { useState, useCallback } from "react";
import {
  Users, Activity, Zap, FileText, AlertTriangle, TrendingUp, TrendingDown,
  Minus, ChevronRight, Bell, Settings, Search, Check, Send, RefreshCw,
  Star, Package, MessageCircle, BarChart2, User, X, ChevronLeft,
  Sparkles, Clock, Calendar, Award, Heart, Shield
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar, BarChart, Bar, ComposedChart, Area
} from "recharts";

// ════════════════════════════════════════════════════════════════
//  共通モックデータ（PatientApp.jsx と同一ソース想定）
// ════════════════════════════════════════════════════════════════
const PATIENTS = [
  {
    id: "p1", name: "吉村 和紘", age: 42, condition: "右膝関節炎（変形性）",
    alert: "high", latestVas: 6, vasTrend: "up", lastLog: "4/5", nextAppt: "4/15 14:00",
    logs: [
      { date: "3/23", vas: 4, rom: 88, walkEase: 6, qol: 7 },
      { date: "3/26", vas: 5, rom: 85, walkEase: 6, qol: 6 },
      { date: "3/29", vas: 6, rom: 80, walkEase: 5, qol: 5 },
      { date: "4/1",  vas: 7, rom: 78, walkEase: 4, qol: 5 },
      { date: "4/3",  vas: 6, rom: 77, walkEase: 5, qol: 5 },
      { date: "4/5",  vas: 6, rom: 77, walkEase: 5, qol: 5 },
    ],
  },
  {
    id: "p2", name: "山田 花子", age: 35, condition: "腰部脊柱管狭窄症",
    alert: "medium", latestVas: 4, vasTrend: "stable", lastLog: "4/4", nextAppt: "4/18 10:00",
    logs: [
      { date: "3/25", vas: 6, rom: 60, walkEase: 4, qol: 5 },
      { date: "3/28", vas: 5, rom: 63, walkEase: 5, qol: 5 },
      { date: "3/31", vas: 5, rom: 65, walkEase: 5, qol: 6 },
      { date: "4/3",  vas: 4, rom: 67, walkEase: 6, qol: 6 },
      { date: "4/4",  vas: 4, rom: 68, walkEase: 6, qol: 7 },
    ],
  },
  {
    id: "p3", name: "佐藤 一郎", age: 58, condition: "五十肩（左）",
    alert: "low", latestVas: 2, vasTrend: "down", lastLog: "4/5", nextAppt: "4/20 15:30",
    logs: [
      { date: "3/26", vas: 5, rom: 70, walkEase: 8, qol: 6 },
      { date: "3/29", vas: 4, rom: 75, walkEase: 8, qol: 7 },
      { date: "4/1",  vas: 3, rom: 80, walkEase: 9, qol: 7 },
      { date: "4/4",  vas: 2, rom: 90, walkEase: 9, qol: 8 },
    ],
  },
  {
    id: "p4", name: "中村 美咲", age: 29, condition: "腸脛靭帯炎（ランナー膝）",
    alert: "high", latestVas: 7, vasTrend: "up", lastLog: "4/3", nextAppt: "4/12 11:00",
    logs: [
      { date: "3/28", vas: 4, rom: 100, walkEase: 6, qol: 7 },
      { date: "3/31", vas: 5, rom: 98,  walkEase: 5, qol: 6 },
      { date: "4/2",  vas: 6, rom: 95,  walkEase: 4, qol: 5 },
      { date: "4/3",  vas: 7, rom: 93,  walkEase: 4, qol: 5 },
    ],
  },
  {
    id: "p5", name: "高橋 健", age: 47, condition: "変形性股関節症",
    alert: "medium", latestVas: 5, vasTrend: "stable", lastLog: "4/4", nextAppt: "4/16 13:00",
    logs: [
      { date: "3/27", vas: 5, rom: 82, walkEase: 6, qol: 6 },
      { date: "3/30", vas: 6, rom: 80, walkEase: 5, qol: 5 },
      { date: "4/2",  vas: 5, rom: 81, walkEase: 6, qol: 6 },
      { date: "4/4",  vas: 5, rom: 80, walkEase: 6, qol: 6 },
    ],
  },
];

const PRODUCTS = [
  { id: "prod1", name: "プロ・リカバリーゼリー", emoji: "🫐", price: 3980, color: "#3b82f6" },
  { id: "prod2", name: "膝用サポーター Pro",     emoji: "🦵", price: 8800, color: "#475569" },
  { id: "prod3", name: "関節ケアサプリ EX",       emoji: "💊", price: 5400, color: "#10b981" },
  { id: "prod4", name: "温熱リカバリーパッド",   emoji: "🔥", price: 12800, color: "#f97316" },
];

// ────────────────────────────────────────
//  アラートバッジ
// ────────────────────────────────────────
function AlertBadge({ level }) {
  const cfg = {
    high:   { label: "要介入", bg: "#fef2f2", color: "#ef4444", border: "#fecaca" },
    medium: { label: "経過観察", bg: "#fffbeb", color: "#f59e0b", border: "#fde68a" },
    low:    { label: "良好",   bg: "#f0fdf4", color: "#22c55e", border: "#bbf7d0" },
  }[level];
  return (
    <span className="text-xs px-2 py-0.5 rounded-full font-semibold border"
      style={{ background: cfg.bg, color: cfg.color, borderColor: cfg.border }}>
      {cfg.label}
    </span>
  );
}

// ════════════════════════════════════════════════════════════════
//  ① 患者一覧タブ
// ════════════════════════════════════════════════════════════════
function PatientListTab({ patients, onSelectPatient }) {
  const [search, setSearch] = useState("");
  const [filterAlert, setFilterAlert] = useState("all");

  const filtered = patients.filter(p => {
    const matchSearch = p.name.includes(search) || p.condition.includes(search);
    const matchFilter = filterAlert === "all" || p.alert === filterAlert;
    return matchSearch && matchFilter;
  });

  const highCount = patients.filter(p => p.alert === "high").length;

  return (
    <div className="space-y-4">
      {/* サマリーカード */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "登録患者数", value: patients.length, unit: "名", color: "#2563eb", bg: "#eff6ff" },
          { label: "要介入", value: highCount, unit: "名", color: "#ef4444", bg: "#fef2f2" },
          { label: "今日の予約", value: 3, unit: "件", color: "#8b5cf6", bg: "#f5f3ff" },
        ].map(item => (
          <div key={item.label} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 text-center">
            <p className="text-slate-400 text-xs mb-1" style={{ fontSize: "10px" }}>{item.label}</p>
            <p className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</p>
            <p className="text-slate-400 text-xs">{item.unit}</p>
          </div>
        ))}
      </div>

      {/* フィルター */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3">
        <div className="relative mb-3">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="患者名・症状で検索..."
            className="w-full pl-8 pr-3 py-2 bg-slate-50 rounded-xl text-sm text-slate-700 border-0 outline-none placeholder-slate-300" />
        </div>
        <div className="flex gap-2">
          {[["all","全員"],["high","要介入"],["medium","経過観察"],["low","良好"]].map(([val, label]) => (
            <button key={val} onClick={() => setFilterAlert(val)}
              className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: filterAlert === val ? "#2563eb" : "#f8fafc",
                color: filterAlert === val ? "#fff" : "#64748b",
              }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 患者リスト */}
      <div className="space-y-2">
        {filtered.map(patient => (
          <button key={patient.id} onClick={() => onSelectPatient(patient.id)}
            className="w-full bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-left flex items-center gap-3 transition-all active:scale-99"
            style={{ borderLeftWidth: 4, borderLeftColor: patient.alert === "high" ? "#ef4444" : patient.alert === "medium" ? "#f59e0b" : "#22c55e" }}>
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
              style={{ background: `linear-gradient(135deg,${patient.alert === "high" ? "#ef4444,#b91c1c" : patient.alert === "medium" ? "#f59e0b,#d97706" : "#22c55e,#16a34a"})` }}>
              {patient.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-slate-800 text-sm font-semibold">{patient.name}</p>
                <AlertBadge level={patient.alert} />
              </div>
              <p className="text-slate-400 text-xs truncate">{patient.condition} ／ {patient.age}歳</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="flex items-center gap-1 text-slate-500 text-xs">
                  <Activity size={11} />
                  VAS <span className="font-semibold" style={{ color: patient.latestVas >= 7 ? "#ef4444" : patient.latestVas >= 5 ? "#f97316" : "#22c55e" }}>{patient.latestVas}</span>
                  {patient.vasTrend === "up" ? <TrendingUp size={11} className="text-red-400" />
                    : patient.vasTrend === "down" ? <TrendingDown size={11} className="text-green-500" />
                    : <Minus size={11} className="text-slate-400" />}
                </span>
                <span className="text-slate-400 text-xs">次回：{patient.nextAppt}</span>
              </div>
            </div>
            <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  ② 個別分析タブ
// ════════════════════════════════════════════════════════════════
function PatientAnalysisTab({ patient, onBack }) {
  const latest = patient.logs[patient.logs.length - 1];
  const radarData = [
    { subject: "痛みのなさ", value: 10 - latest.vas },
    { subject: "可動域",     value: Math.round((latest.rom / 130) * 10) },
    { subject: "歩きやすさ", value: latest.walkEase },
    { subject: "QOL",        value: latest.qol },
  ];
  const trendData = patient.logs.map(l => ({
    date: l.date,
    "VAS": l.vas,
    "ROM(正規化)": Math.round((l.rom / 130) * 10),
    "歩きやすさ": l.walkEase,
    "QOL": l.qol,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0">
          <ChevronLeft size={16} className="text-slate-500" />
        </button>
        <div>
          <p className="text-slate-700 text-sm font-bold">{patient.name}</p>
          <p className="text-slate-400 text-xs">{patient.condition}</p>
        </div>
        <AlertBadge level={patient.alert} />
      </div>

      {/* スコアグリッド */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "VAS", value: latest.vas, color: latest.vas >= 7 ? "#ef4444" : latest.vas >= 5 ? "#f97316" : "#22c55e", suffix: "/10" },
          { label: "ROM", value: latest.rom, color: "#3b82f6", suffix: "°" },
          { label: "歩き", value: latest.walkEase, color: "#8b5cf6", suffix: "/10" },
          { label: "QOL", value: latest.qol, color: "#06b6d4", suffix: "/10" },
        ].map(item => (
          <div key={item.label} className="bg-white rounded-xl shadow-sm border border-slate-100 p-2 text-center">
            <p className="text-slate-400 text-xs" style={{ fontSize: "9px" }}>{item.label}</p>
            <p className="font-bold text-lg" style={{ color: item.color, lineHeight: 1.2 }}>{item.value}</p>
            <p className="text-slate-300 text-xs" style={{ fontSize: "9px" }}>{item.suffix}</p>
          </div>
        ))}
      </div>

      {/* レーダーチャート */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-xs font-bold mb-1">総合バランス（現在）</p>
        <ResponsiveContainer width="100%" height={180}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
            <Radar dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* トレンドチャート */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-xs font-bold mb-3">スコア推移（VASは高いほど悪化）</p>
        <ResponsiveContainer width="100%" height={170}>
          <ComposedChart data={trendData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
            <Area type="monotone" dataKey="VAS" stroke="#ef4444" fill="#ef444415" strokeWidth={2} />
            <Line type="monotone" dataKey="ROM(正規化)" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} />
            <Line type="monotone" dataKey="歩きやすさ" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 2 }} />
            <Line type="monotone" dataKey="QOL" stroke="#06b6d4" strokeWidth={2} dot={{ r: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* VASバーチャート */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-xs font-bold mb-3">VAS推移（詳細）</p>
        <ResponsiveContainer width="100%" height={100}>
          <BarChart data={patient.logs} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
            <Bar dataKey="vas" name="VAS" fill="#ef4444" radius={[4, 4, 0, 0]}
              label={{ position: "top", fontSize: 9, fill: "#94a3b8" }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  ③ AI処方アシストタブ
// ════════════════════════════════════════════════════════════════
function AIAssistTab({ patients, products }) {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [showAutoSuggest, setShowAutoSuggest] = useState(false);

  const highAlertPatients = patients.filter(p => p.alert === "high" || p.alert === "medium");

  const autoSuggest = (patient) => {
    if (!patient) return;
    const suggestions = [];
    const latest = patient.logs[patient.logs.length - 1];
    if (latest.vas >= 6) suggestions.push("prod1", "prod2");
    if (latest.rom < 80) suggestions.push("prod4");
    setSelectedProducts(suggestions);
    setMessage(`${patient.name}さん、最近のスコアを確認しました。今の状態に合わせていくつかアイテムをご提案します。無理のない範囲でセルフケアのご参考にしていただければ幸いです。 ─ 田中PT`);
    setShowAutoSuggest(true);
  };

  const handleSend = () => {
    setSent(true);
    setTimeout(() => { setSent(false); setSelectedPatient(null); setSelectedProducts([]); setMessage(""); setShowAutoSuggest(false); }, 3000);
  };

  const toggleProduct = (id) => setSelectedProducts(prev =>
    prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
  );

  return (
    <div className="space-y-4">
      {/* アラートサマリー */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 flex items-start gap-3">
        <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-amber-800 text-sm font-semibold">介入が必要な患者がいます</p>
          <p className="text-amber-600 text-xs mt-0.5">
            {patients.filter(p => p.alert === "high").map(p => p.name).join("、")} さんの痛みが悪化しています
          </p>
        </div>
      </div>

      {/* ステップ1：患者選択 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">1</div>
          <p className="text-slate-700 text-sm font-bold">患者を選択</p>
        </div>
        <div className="space-y-2">
          {highAlertPatients.map(p => (
            <button key={p.id} onClick={() => { setSelectedPatient(p.id); setShowAutoSuggest(false); setSelectedProducts([]); setMessage(""); }}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all border"
              style={{
                background: selectedPatient === p.id ? "#eff6ff" : "#f8fafc",
                borderColor: selectedPatient === p.id ? "#3b82f6" : "#e2e8f0",
              }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ background: p.alert === "high" ? "linear-gradient(135deg,#ef4444,#b91c1c)" : "linear-gradient(135deg,#f59e0b,#d97706)" }}>
                {p.name[0]}
              </div>
              <div className="flex-1">
                <p className="text-slate-700 text-xs font-semibold">{p.name}</p>
                <p className="text-slate-400 text-xs">VAS {p.latestVas} ／ {p.condition}</p>
              </div>
              <AlertBadge level={p.alert} />
            </button>
          ))}
        </div>
      </div>

      {/* ステップ2：AI自動提案 */}
      {selectedPatient && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">2</div>
              <p className="text-slate-700 text-sm font-bold">AIが商品を自動提案</p>
            </div>
            <button onClick={() => autoSuggest(patients.find(p => p.id === selectedPatient))}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white"
              style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
              <Sparkles size={12} /> 自動提案
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {products.map(p => {
              const isSelected = selectedProducts.includes(p.id);
              const isAiSuggested = showAutoSuggest && (
                (selectedProducts.includes(p.id) && p.id !== "prod3") || p.id === "prod1"
              );
              return (
                <button key={p.id} onClick={() => toggleProduct(p.id)}
                  className="flex items-center gap-2 p-2.5 rounded-xl border-2 transition-all text-left"
                  style={{ borderColor: isSelected ? p.color : "#e2e8f0", background: isSelected ? `${p.color}10` : "#f8fafc" }}>
                  <span className="text-xl">{p.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-700 text-xs font-medium leading-tight truncate">{p.name}</p>
                    <p className="text-slate-400 text-xs">¥{p.price.toLocaleString()}</p>
                  </div>
                  {isSelected && <Check size={14} style={{ color: p.color, flexShrink: 0 }} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ステップ3：メッセージ */}
      {selectedPatient && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">3</div>
            <p className="text-slate-700 text-sm font-bold">患者へのメッセージ</p>
          </div>
          <textarea value={message} onChange={e => setMessage(e.target.value)}
            rows={4}
            className="w-full p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200 outline-none resize-none leading-relaxed"
            placeholder="患者へのメッセージを入力（AIが自動提案するか、直接入力してください）" />
          <button onClick={handleSend} disabled={!message || selectedProducts.length === 0}
            className="mt-3 w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            style={{ background: sent ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,#1e3a5f,#2563eb)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
            {sent ? <><Check size={16} /> 通知を送信しました！</> : <><Send size={16} /> 患者アプリへ通知を送る</>}
          </button>
          <p className="text-slate-300 text-center mt-2" style={{ fontSize: "9px" }}>
            ※商品購入は患者の任意です。効果の保証を含む表現は自動除外されます
          </p>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  ④ レポート自動生成タブ
// ════════════════════════════════════════════════════════════════
function ReportGeneratorTab({ patients }) {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [memo, setMemo] = useState("");
  const [generatedReport, setGeneratedReport] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportSent, setReportSent] = useState(false);

  const REPORT_TEMPLATES = {
    p1: (memo) => `田中 大輔 PTより フォローアップレポート
━━━━━━━━━━━━━━━━━━━━━
吉村さん、本日はご相談ありがとうございました。

■ 今回のご相談について
${memo.includes("サプリ") ? "ご状態を確認し、栄養サポートについてご提案させていただきました。" : ""}${memo.includes("ストレッチ") ? "膝まわりのストレッチについてご案内しました。" : ""}ログのデータを拝見すると、ここ数日は痛みが続いているようですね。

■ セルフケアのご提案
・${memo.includes("ストレッチ") ? memo.match(/週\S+回/) ? `太もも前面のストレッチを${memo.match(/週\S+回/)[0]}程度、無理のない範囲でお試しください。` : "ストレッチを継続していただけると、状態の変化が確認しやすくなります。" : "今の時期は、患部を冷やしすぎず、適度に温めることを意識してみてください。"}
・日常の歩行では、膝に過度な負荷がかかる動作（急な方向転換など）をなるべく避けてみましょう。
${memo.includes("アイシング") ? "・入浴前の10分程度のアイシングをお試しいただければと思います。" : ""}

■ お身体の記録について
毎日のVASスコアの記録を続けていただいています。引き続き記録をお願いできると、状態の変化を一緒に確認していきやすくなります。

■ 次回のご相談
2週間後を目安にまたご相談いただければと思います。

━━━━━━━━━━━━━━━━━━━━━
【重要事項】本レポートはPTの個人的な提案です。医師の診断・治療に代わるものではありません。症状が悪化した場合は医療機関をご受診ください。`,
    default: (memo, name) => `担当PTより フォローアップレポート
━━━━━━━━━━━━━━━━━━━━━
${name}さん、本日はご相談ありがとうございました。

■ 今回のご相談について
ご入力いただいたメモをもとに、セルフケアのご提案をまとめました。

■ ケアのポイント
・${memo || "継続的なセルフケアを心がけましょう。"}

■ 次回について
引き続きログの記録をお願いします。変化があればご連絡ください。

━━━━━━━━━━━━━━━━━━━━━
【重要事項】本レポートはPTの個人的な提案です。医師の診断・治療に代わるものではありません。`,
  };

  const handleGenerate = () => {
    if (!memo || !selectedPatient) return;
    setIsGenerating(true);
    setGeneratedReport("");
    const patient = patients.find(p => p.id === selectedPatient);
    const template = REPORT_TEMPLATES[selectedPatient] || ((m) => REPORT_TEMPLATES.default(m, patient.name));
    let i = 0;
    const full = template(memo);
    const interval = setInterval(() => {
      i += 8;
      if (i >= full.length) { setGeneratedReport(full); setIsGenerating(false); clearInterval(interval); }
      else setGeneratedReport(full.slice(0, i));
    }, 30);
  };

  const handleSend = () => {
    setReportSent(true);
    setTimeout(() => { setReportSent(false); setGeneratedReport(""); setMemo(""); }, 3000);
  };

  return (
    <div className="space-y-4">
      {/* ヘルプ */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 flex items-start gap-3 border border-blue-100">
        <Sparkles size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-blue-800 text-xs font-semibold">AI レポートアシスト</p>
          <p className="text-blue-600 text-xs mt-0.5 leading-relaxed">相談後のメモを1〜2行入力するだけで、患者向けの丁寧なフォローアップレポートをAIがドラフトします</p>
        </div>
      </div>

      {/* 患者選択 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-xs font-bold mb-2">① 患者を選択</p>
        <div className="grid grid-cols-1 gap-2">
          {patients.slice(0, 3).map(p => (
            <button key={p.id} onClick={() => setSelectedPatient(p.id)}
              className="flex items-center gap-3 p-2.5 rounded-xl border transition-all text-left"
              style={{ borderColor: selectedPatient === p.id ? "#2563eb" : "#e2e8f0", background: selectedPatient === p.id ? "#eff6ff" : "#f8fafc" }}>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">{p.name[0]}</div>
              <div>
                <p className="text-slate-700 text-xs font-semibold">{p.name}</p>
                <p className="text-slate-400 text-xs">{p.condition}</p>
              </div>
              {selectedPatient === p.id && <Check size={14} className="text-blue-500 ml-auto" />}
            </button>
          ))}
        </div>
      </div>

      {/* メモ入力 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-xs font-bold mb-1">② 施術メモを入力</p>
        <p className="text-slate-400 text-xs mb-2">箇条書き・走り書きでOK。AIが丁寧な文章に変換します</p>
        <div className="bg-slate-50 rounded-xl p-2 mb-2 border border-dashed border-slate-200">
          <p className="text-slate-400 text-xs font-medium mb-1">入力例：</p>
          <p className="text-slate-500 text-xs leading-relaxed">「サプリA推奨、ストレッチ週3回、次回2週後」</p>
        </div>
        <textarea value={memo} onChange={e => setMemo(e.target.value)} rows={3}
          className="w-full p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200 outline-none resize-none leading-relaxed"
          placeholder="施術後のメモを入力..." />
        <button onClick={handleGenerate} disabled={!memo || !selectedPatient || isGenerating}
          className="mt-2 w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", boxShadow: "0 4px 12px rgba(124,58,237,0.3)" }}>
          {isGenerating ? <><RefreshCw size={14} className="animate-spin" /> 生成中...</> : <><Sparkles size={14} /> AIでレポートを生成</>}
        </button>
      </div>

      {/* 生成されたレポート */}
      {generatedReport && (
        <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-5 rounded-full bg-blue-500" />
              <p className="text-slate-700 text-xs font-bold">生成されたレポート（確認・編集可能）</p>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-600 font-medium">AIドラフト</span>
          </div>
          <textarea value={generatedReport} onChange={e => setGeneratedReport(e.target.value)} rows={12}
            className="w-full p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-100 outline-none resize-none leading-relaxed font-mono" />
          <button onClick={handleSend}
            className="mt-3 w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all"
            style={{ background: reportSent ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,#1e3a5f,#2563eb)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
            {reportSent ? <><Check size={16} /> 患者へ送信しました！</> : <><Send size={16} /> 確認済み ─ 患者へ送信</>}
          </button>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  サイドナビゲーション（横並びタブ）
// ════════════════════════════════════════════════════════════════
const PT_TABS = [
  { id: "list",    label: "患者一覧",  Icon: Users },
  { id: "analysis",label: "分析",      Icon: BarChart2 },
  { id: "assist",  label: "AI処方",    Icon: Zap },
  { id: "report",  label: "レポート",  Icon: FileText },
];

// ════════════════════════════════════════════════════════════════
//  メインエクスポート
// ════════════════════════════════════════════════════════════════
export default function PTAdminDashboard() {
  const [activeTab, setActiveTab] = useState("list");
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const handleSelectPatient = (id) => {
    setSelectedPatientId(id);
    setActiveTab("analysis");
  };

  const selectedPatient = PATIENTS.find(p => p.id === selectedPatientId);
  const highAlertCount = PATIENTS.filter(p => p.alert === "high").length;

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "-apple-system,BlinkMacSystemFont,'Hiragino Sans',sans-serif" }}>
      {/* トースト */}
      {toast && (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 100, padding: "12px 20px", borderRadius: 16, background: "linear-gradient(135deg,#1e3a5f,#2563eb)", color: "#fff", fontSize: 12, fontWeight: 600, boxShadow: "0 8px 28px rgba(37,99,235,0.4)", whiteSpace: "nowrap" }}>
          {toast}
        </div>
      )}

      {/* ヘッダー */}
      <div style={{ background: "linear-gradient(135deg,#0f172a,#1e3a5f)", padding: "48px 16px 16px" }}>
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-blue-300 text-xs">PT 管理ダッシュボード</p>
            <h1 className="text-white text-lg font-bold">田中 大輔 PT</h1>
          </div>
          <div className="flex items-center gap-2">
            {highAlertCount > 0 && (
              <div className="relative">
                <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Bell size={18} className="text-white" />
                </button>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-400 rounded-full text-white text-xs flex items-center justify-center font-bold">{highAlertCount}</span>
              </div>
            )}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">田</div>
          </div>
        </div>
      </div>

      {/* タブナビゲーション */}
      <div className="flex border-b border-slate-200 bg-white shadow-sm sticky top-0 z-20">
        {PT_TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button key={id} onClick={() => setActiveTab(id)}
              className="flex-1 flex flex-col items-center gap-0.5 py-3 relative transition-all"
              style={{ color: isActive ? "#2563eb" : "#94a3b8" }}>
              <Icon size={18} />
              <span style={{ fontSize: "10px", fontWeight: 600 }}>{label}</span>
              {isActive && (
                <div className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-blue-600" />
              )}
            </button>
          );
        })}
      </div>

      {/* コンテンツ */}
      <div className="p-4 pb-8">
        {activeTab === "list" && (
          <PatientListTab patients={PATIENTS} onSelectPatient={handleSelectPatient} />
        )}
        {activeTab === "analysis" && (
          selectedPatient
            ? <PatientAnalysisTab patient={selectedPatient} onBack={() => setActiveTab("list")} />
            : (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
                <BarChart2 size={40} className="text-slate-300 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">患者一覧から患者を選択してください</p>
                <button onClick={() => setActiveTab("list")} className="mt-4 px-6 py-2.5 rounded-xl text-sm font-medium text-white" style={{ background: "linear-gradient(135deg,#1e3a5f,#2563eb)" }}>
                  患者一覧へ
                </button>
              </div>
            )
        )}
        {activeTab === "assist" && (
          <AIAssistTab patients={PATIENTS} products={PRODUCTS} />
        )}
        {activeTab === "report" && (
          <ReportGeneratorTab patients={PATIENTS} />
        )}
      </div>
    </div>
  );
}
