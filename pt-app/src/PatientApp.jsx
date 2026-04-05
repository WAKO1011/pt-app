import { useState, useCallback } from "react";
import {
  Home, Activity, ShoppingBag, User, QrCode, Bell, ChevronRight,
  Star, Heart, Calendar, Clock, Check, MessageCircle, TrendingUp,
  TrendingDown, Shield, ArrowRight, Zap, X, Repeat, Settings,
  FileText, AlertCircle, Minus, Award, ShieldCheck, Package
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar
} from "recharts";

// ════════════════════════════════════════════════════════════════
//  共通モックデータ（患者・PT双方から参照）
// ════════════════════════════════════════════════════════════════
export const SHARED_DATA = {
  patient: {
    id: "p1", name: "吉村 和紘", nameShort: "吉村",
    cardNumber: "PT-000247", age: 42,
    condition: "右膝関節炎（変形性）", joinDate: "2025-11-01",
  },
  pt: { name: "田中 大輔", title: "理学療法士", avatar: "田" },
  nextAppointment: {
    date: "2026-04-15", time: "14:00",
    type: "20分オンライン相談", ptName: "田中 大輔",
  },
  ptMessage: {
    text: "こんにちは、吉村さん。ここ数日のログを確認しました。膝の痛みが続いているようですね。お伝えしたストレッチを続けていただきつつ、今日は少し休養を優先してみてください。",
    time: "本日 9:30", unread: true,
  },
  bodyLogs: [
    { date: "3/23", vas: 4, rom: 88, walkEase: 6, qol: 7 },
    { date: "3/26", vas: 5, rom: 85, walkEase: 6, qol: 6 },
    { date: "3/29", vas: 6, rom: 80, walkEase: 5, qol: 5 },
    { date: "4/1",  vas: 7, rom: 78, walkEase: 4, qol: 5 },
    { date: "4/3",  vas: 6, rom: 77, walkEase: 5, qol: 5 },
    { date: "4/5",  vas: 6, rom: 77, walkEase: 5, qol: 5 },
  ],
  products: [
    {
      id: "prod1", name: "プロ・リカバリーゼリー", nameEn: "Pro Recovery Jelly",
      category: "supplement", price: 3980, originalPrice: 4980,
      subscriptionPrice: 3280, subscriptionInterval: "月1回",
      tags: ["グルコサミン", "コラーゲン", "CoQ10"],
      rating: 4.3, reviews: 128, ptRecommended: true,
      emoji: "🫐", accentColor: "#3b82f6",
      description: "膝・関節のセルフケアをサポートする高機能ゼリー。1日1本の手軽さが人気です。",
    },
    {
      id: "prod2", name: "膝用サポーター Pro", nameEn: "Knee Support Pro",
      category: "equipment", price: 8800, originalPrice: 11000,
      subscriptionPrice: null,
      tags: ["医療素材", "左右兼用", "薄型"],
      rating: 4.6, reviews: 342, ptRecommended: true,
      emoji: "🦵", accentColor: "#475569",
      description: "PT監修の設計で、日常動作をしっかりサポート。薄型で衣服の下にも着用できます。",
    },
    {
      id: "prod3", name: "関節ケアサプリ EX", nameEn: "Joint Care EX",
      category: "supplement", price: 5400, originalPrice: 6800,
      subscriptionPrice: 4500, subscriptionInterval: "月1回",
      tags: ["MSM", "ヒアルロン酸", "ビタミンD"],
      rating: 4.1, reviews: 89, ptRecommended: false,
      emoji: "💊", accentColor: "#10b981",
      description: "3種の有効成分を配合。関節の動きが気になる方へのセルフケアに。",
    },
    {
      id: "prod4", name: "温熱リカバリーパッド", nameEn: "Thermal Pad",
      category: "device", price: 12800, originalPrice: 15800,
      subscriptionPrice: null,
      tags: ["遠赤外線", "USB充電", "3段階"],
      rating: 4.5, reviews: 201, ptRecommended: false,
      emoji: "🔥", accentColor: "#f97316",
      description: "遠赤外線で深部まで温熱ケア。3段階の温度調節で快適に使用できます。",
    },
  ],
  consultationHistory: [
    { id: "c1", date: "2026-04-05", type: "10分相談", ptName: "田中 大輔", reportText: "膝の屈曲角度の変化を確認。ストレッチ継続を提案。リカバリーゼリーを試してみることをご提案しました。" },
    { id: "c2", date: "2026-03-22", type: "20分相談", ptName: "田中 大輔", reportText: "歩行時の痛みが軽減傾向。セルフチェック方法をご説明しました。" },
    { id: "c3", date: "2026-03-08", type: "10分相談", ptName: "田中 大輔", reportText: "初回オンライン相談。現在の状態を確認し、自宅でのケアプランをお伝えしました。" },
  ],
};

// ════════════════════════════════════════════════════════════════
//  ホームタブ
// ════════════════════════════════════════════════════════════════
function HomeTab({ data, onSwitchTab, addToCart }) {
  const latestLog = data.bodyLogs[data.bodyLogs.length - 1];
  const prevLog   = data.bodyLogs[data.bodyLogs.length - 2];
  const vasTrend  = latestLog.vas > prevLog.vas ? "up" : latestLog.vas < prevLog.vas ? "down" : "stable";
  const recommendedProducts = data.products.filter(p => p.ptRecommended);

  return (
    <div className="space-y-4 pb-4">
      {/* PTからのメッセージ */}
      {data.ptMessage.unread && (
        <div className="mx-4 rounded-2xl overflow-hidden shadow-sm"
          style={{ background: "linear-gradient(135deg,#eff6ff,#f0fdf4)", border: "1px solid #dbeafe" }}>
          <div className="px-4 py-3 flex items-start gap-3">
            <div className="relative flex-shrink-0 mt-0.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow">
                {data.pt.avatar}
              </div>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-400 rounded-full border-2 border-white text-white text-xs flex items-center justify-center font-bold">1</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-700 text-xs font-bold">{data.pt.name} PT より</p>
                <p className="text-slate-400 text-xs">{data.ptMessage.time}</p>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{data.ptMessage.text}</p>
            </div>
          </div>
        </div>
      )}

      {/* 今日の状態サマリー */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-slate-700 text-sm font-bold">今日の状態</p>
          <button onClick={() => onSwitchTab("score")} className="text-blue-500 text-xs font-medium flex items-center gap-0.5">
            記録する <ChevronRight size={13} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: "痛み", value: latestLog.vas, unit: "/10", color: latestLog.vas >= 7 ? "#ef4444" : latestLog.vas >= 5 ? "#f97316" : "#22c55e", lower: true },
            { label: "可動域", value: latestLog.rom, unit: "°", color: "#3b82f6", lower: false },
            { label: "歩きやすさ", value: latestLog.walkEase, unit: "/10", color: "#8b5cf6", lower: false },
            { label: "QOL", value: latestLog.qol, unit: "/10", color: "#06b6d4", lower: false },
          ].map(item => (
            <div key={item.label} className="bg-slate-50 rounded-xl p-2 text-center">
              <p className="text-slate-400 text-xs mb-1" style={{ fontSize: "9px" }}>{item.label}</p>
              <p className="font-bold text-base" style={{ color: item.color, lineHeight: 1.1 }}>{item.value}</p>
              <p className="text-slate-300 text-xs">{item.unit}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 mt-2.5 pt-2.5 border-t border-slate-50">
          {vasTrend === "up"
            ? <TrendingUp size={13} className="text-red-400" />
            : vasTrend === "down"
            ? <TrendingDown size={13} className="text-green-500" />
            : <Minus size={13} className="text-slate-400" />}
          <p className="text-slate-500 text-xs">
            {vasTrend === "up" ? "前回より痛みが増しています。今日は無理せずお過ごしください。"
             : vasTrend === "down" ? "前回より改善傾向です。このまま継続しましょう。"
             : "前回と同程度です。ログの記録を続けましょう。"}
          </p>
        </div>
      </div>

      {/* 次回予約 */}
      <div className="mx-4 rounded-2xl overflow-hidden shadow-sm" style={{ background: "linear-gradient(135deg,#1e3a5f,#2563eb)" }}>
        <div className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex flex-col items-center justify-center">
            <p className="text-white text-xs font-medium">4月</p>
            <p className="text-white text-xl font-bold leading-none">15</p>
          </div>
          <div className="flex-1">
            <p className="text-blue-200 text-xs mb-0.5">次回のオンライン相談</p>
            <p className="text-white text-sm font-bold">{data.pt.name} PT ／ {data.nextAppointment.time}〜</p>
            <p className="text-blue-200 text-xs">{data.nextAppointment.type}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Calendar size={16} className="text-white" />
          </div>
        </div>
      </div>

      {/* PTからのおすすめ商品 */}
      <div className="mx-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-5 rounded-full" style={{ background: "linear-gradient(to bottom,#2563eb,#7c3aed)" }} />
            <p className="text-slate-700 text-sm font-bold">担当PTのおすすめ</p>
          </div>
          <button onClick={() => onSwitchTab("store")} className="text-blue-500 text-xs font-medium flex items-center gap-0.5">
            ストアへ <ChevronRight size={13} />
          </button>
        </div>
        <div className="space-y-3">
          {recommendedProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `linear-gradient(135deg,${product.accentColor}15,${product.accentColor}30)` }}>
                {product.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-xs px-2 py-0.5 rounded-full text-white font-medium" style={{ background: product.accentColor }}>PT推奨</span>
                </div>
                <p className="text-slate-800 text-sm font-semibold truncate">{product.name}</p>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-blue-600 text-sm font-bold">¥{product.price.toLocaleString()}</p>
                  <button onClick={() => addToCart(product.id)}
                    className="text-xs px-3 py-1.5 rounded-lg text-white font-medium"
                    style={{ background: product.accentColor }}>
                    カートへ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  スコア記録タブ
// ════════════════════════════════════════════════════════════════
const VAS_CONFIG = [
  { max: 0, label: "痛みなし", emoji: "😊", color: "#22c55e" },
  { max: 2, label: "ほぼない", emoji: "🙂", color: "#84cc16" },
  { max: 4, label: "軽度",    emoji: "😐", color: "#eab308" },
  { max: 6, label: "中程度",  emoji: "😟", color: "#f97316" },
  { max: 8, label: "かなり強い", emoji: "😣", color: "#ef4444" },
  { max: 10, label: "耐えられない", emoji: "😭", color: "#b91c1c" },
];
const getVasInfo = (s) => VAS_CONFIG.find(c => s <= c.max) ?? VAS_CONFIG[5];

function ScoreTab({ data, onLogSaved }) {
  const [vas, setVas] = useState(data.bodyLogs[data.bodyLogs.length - 1].vas);
  const [rom, setRom] = useState(data.bodyLogs[data.bodyLogs.length - 1].rom);
  const [walkEase, setWalkEase] = useState(data.bodyLogs[data.bodyLogs.length - 1].walkEase);
  const [qol, setQol] = useState(data.bodyLogs[data.bodyLogs.length - 1].qol);
  const [saved, setSaved] = useState(false);

  const vasInfo = getVasInfo(vas);
  const vasPct = (vas / 10) * 100;

  const handleSave = () => {
    setSaved(true);
    onLogSaved({ vas, rom, walkEase, qol });
    setTimeout(() => setSaved(false), 3000);
  };

  // レーダーチャート用データ（全て0-10に正規化）
  const radarData = [
    { subject: "痛みのなさ", value: 10 - vas, fullMark: 10 },
    { subject: "可動域", value: Math.round((rom / 130) * 10), fullMark: 10 },
    { subject: "歩きやすさ", value: walkEase, fullMark: 10 },
    { subject: "生活の質", value: qol, fullMark: 10 },
  ];

  // トレンドチャート用（正規化）
  const trendData = data.bodyLogs.map(l => ({
    date: l.date,
    "痛み(逆)": 10 - l.vas,
    "可動域": Math.round((l.rom / 130) * 10),
    "歩きやすさ": l.walkEase,
    "QOL": l.qol,
  }));

  return (
    <div className="space-y-4 pb-4">
      {/* 入力エリア */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-5">
        <p className="text-slate-700 text-sm font-bold">今日のスコアを記録</p>

        {/* VASスライダー */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-slate-700 text-xs font-semibold">痛みのレベル（VAS）</p>
              <p className="text-slate-400 text-xs">0 = 痛みなし、10 = 最大の痛み</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg">{vasInfo.emoji}</span>
              <span className="text-xl font-bold" style={{ color: vasInfo.color }}>{vas}</span>
              <span className="text-slate-400 text-xs">/10</span>
            </div>
          </div>
          <div className="relative">
            <div className="h-3 rounded-full overflow-hidden" style={{ background: "linear-gradient(to right,#22c55e,#eab308,#ef4444)" }}>
              <div className="absolute inset-y-0 right-0 bg-slate-100/70 transition-all rounded-r-full" style={{ left: `${vasPct}%` }} />
            </div>
            <input type="range" min={0} max={10} step={1} value={vas}
              onChange={e => setVas(Number(e.target.value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer h-3" />
            <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow-lg transition-all"
              style={{ left: `calc(${vasPct}% - 10px)`, background: vasInfo.color }} />
          </div>
          <div className="flex justify-between px-0.5 mt-1.5">
            {[0,2,4,6,8,10].map(n => <span key={n} className="text-slate-300 text-xs">{n}</span>)}
          </div>
        </div>

        {/* ROMスライダー */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-slate-700 text-xs font-semibold">関節可動域（ROM）</p>
              <p className="text-slate-400 text-xs">膝屈曲 — 正常値：120〜130°</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold text-blue-600">{rom}</span>
              <span className="text-slate-400 text-xs">°</span>
            </div>
          </div>
          <div className="relative">
            <div className="h-3 rounded-full" style={{ background: `linear-gradient(to right,#ef4444,#3b82f6 ${(rom/130)*100}%,#e2e8f0 ${(rom/130)*100}%)` }} />
            <input type="range" min={40} max={130} step={1} value={rom}
              onChange={e => setRom(Number(e.target.value))}
              className="absolute inset-0 w-full opacity-0 cursor-pointer h-3" />
            <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow-lg bg-blue-500 transition-all"
              style={{ left: `calc(${((rom-40)/90)*100}% - 10px)` }} />
          </div>
          <div className="flex justify-between px-0.5 mt-1.5">
            {[40,70,100,130].map(n => <span key={n} className="text-slate-300 text-xs">{n}°</span>)}
          </div>
        </div>

        {/* 歩きやすさ + QOL */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "歩きやすさ", sub: "1=困難、10=快適", val: walkEase, set: setWalkEase, color: "#8b5cf6" },
            { label: "QOL満足度", sub: "1=不満、10=満足", val: qol, set: setQol, color: "#06b6d4" },
          ].map(item => (
            <div key={item.label} className="bg-slate-50 rounded-xl p-3">
              <p className="text-slate-700 text-xs font-semibold mb-0.5">{item.label}</p>
              <p className="text-slate-400" style={{ fontSize: "9px" }}>{item.sub}</p>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => item.set(Math.max(1, item.val - 1))}
                  className="w-7 h-7 rounded-full border border-slate-200 text-slate-500 font-bold flex items-center justify-center text-sm">−</button>
                <span className="flex-1 text-center text-2xl font-bold" style={{ color: item.color }}>{item.val}</span>
                <button onClick={() => item.set(Math.min(10, item.val + 1))}
                  className="w-7 h-7 rounded-full border border-slate-200 text-slate-500 font-bold flex items-center justify-center text-sm">＋</button>
              </div>
            </div>
          ))}
        </div>

        {/* 保存ボタン */}
        <button onClick={handleSave}
          className="w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all"
          style={{ background: saved ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,#1e3a5f,#2563eb)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
          {saved ? <><Check size={16} /> 記録しました！</> : "今日のスコアを保存する"}
        </button>
      </div>

      {/* レーダーチャート */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-sm font-bold mb-1">現在の総合バランス</p>
        <p className="text-slate-400 text-xs mb-3">すべての指標を10段階に正規化（高いほど良い状態）</p>
        <ResponsiveContainer width="100%" height={200}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#94a3b8" }} />
            <PolarRadiusAxis domain={[0, 10]} tick={false} axisLine={false} />
            <Radar name="今日" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* トレンドチャート */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-sm font-bold mb-1">スコアの推移（過去2週間）</p>
        <p className="text-slate-400 text-xs mb-3">痛みは「痛みのなさ」として反転表示</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={trendData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 9, fill: "#94a3b8" }} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
            <Line type="monotone" dataKey="痛み(逆)" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="可動域" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="歩きやすさ" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="QOL" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  ストア（EC）タブ
// ════════════════════════════════════════════════════════════════
function StoreTab({ products, ptRecommendedIds, cart, onAddToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [subscriptions, setSubscriptions] = useState({});

  const toggleSubscription = (id) => setSubscriptions(s => ({ ...s, [id]: !s[id] }));

  if (selectedProduct) {
    const p = products.find(x => x.id === selectedProduct);
    const isSub = subscriptions[p.id];
    const finalPrice = isSub && p.subscriptionPrice ? p.subscriptionPrice : p.price;
    return (
      <div className="pb-4">
        <div className="mx-4 mt-2 mb-4 flex items-center gap-2">
          <button onClick={() => setSelectedProduct(null)}
            className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-500" />
          </button>
          <p className="text-slate-700 text-sm font-bold">商品詳細</p>
        </div>
        <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="h-40 flex items-center justify-center text-6xl"
            style={{ background: `linear-gradient(135deg,${p.accentColor}10,${p.accentColor}25)` }}>
            {p.emoji}
          </div>
          <div className="p-5 space-y-4">
            {ptRecommendedIds.includes(p.id) && (
              <span className="text-xs px-3 py-1 rounded-full text-white font-medium" style={{ background: p.accentColor }}>
                担当PTが推奨
              </span>
            )}
            <div>
              <p className="text-slate-400 text-xs">{p.nameEn}</p>
              <h2 className="text-slate-800 text-lg font-bold">{p.name}</h2>
            </div>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={12} style={{ color:"#fbbf24", fill: i<=Math.round(p.rating)?"#fbbf24":"none" }} />)}
              <span className="text-slate-500 text-xs ml-1">{p.rating} ({p.reviews.toLocaleString()}件)</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{p.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map(t => <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-200">{t}</span>)}
            </div>
            {p.subscriptionPrice && (
              <div className="rounded-xl border-2 p-3 transition-all"
                style={{ borderColor: isSub ? p.accentColor : "#e2e8f0", background: isSub ? `${p.accentColor}08` : "#f8fafc" }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-700 text-xs font-semibold flex items-center gap-1"><Repeat size={11} /> 定期購入（{p.subscriptionInterval}）</p>
                    <p className="text-slate-400 text-xs mt-0.5">通常価格より<span className="font-semibold text-green-600">¥{(p.price - p.subscriptionPrice).toLocaleString()}お得</span></p>
                  </div>
                  <button onClick={() => toggleSubscription(p.id)}
                    className="w-12 h-6 rounded-full transition-all relative"
                    style={{ background: isSub ? p.accentColor : "#e2e8f0" }}>
                    <div className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all" style={{ left: isSub ? "26px" : "2px" }} />
                  </button>
                </div>
              </div>
            )}
            <div className="flex items-end gap-2 pt-1">
              <div>
                {isSub && p.subscriptionPrice
                  ? <><p className="text-slate-300 text-xs line-through">¥{p.price.toLocaleString()}</p><p className="text-2xl font-bold" style={{ color: p.accentColor }}>¥{p.subscriptionPrice.toLocaleString()}<span className="text-sm text-slate-400 font-normal">（税込）</span></p></>
                  : <><p className="text-slate-300 text-xs line-through">¥{p.originalPrice.toLocaleString()}</p><p className="text-2xl font-bold" style={{ color: p.accentColor }}>¥{p.price.toLocaleString()}<span className="text-sm text-slate-400 font-normal">（税込）</span></p></>
                }
              </div>
            </div>
            <button onClick={() => { onAddToCart(p.id); setSelectedProduct(null); }}
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2"
              style={{ background: `linear-gradient(135deg,${p.accentColor},${p.accentColor}cc)`, boxShadow: `0 4px 16px ${p.accentColor}40` }}>
              <Package size={16} /> カートに追加
            </button>
            <p className="text-center text-slate-300" style={{ fontSize: "9px" }}>
              ※本商品は食品です。疾患の治療・予防を目的とした医薬品ではありません
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-4">
      {/* PT推奨バナー */}
      <div className="mx-4 mb-4 rounded-2xl overflow-hidden shadow-sm" style={{ background: "linear-gradient(135deg,#1e3a5f,#2563eb)" }}>
        <div className="p-4 flex items-center gap-3">
          <Award size={28} className="text-yellow-300 flex-shrink-0" />
          <div>
            <p className="text-blue-200 text-xs">田中 PT によるキュレーション</p>
            <p className="text-white text-sm font-bold">あなたに合わせたおすすめ商品</p>
          </div>
        </div>
      </div>

      {/* 商品グリッド */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {products.map(p => {
          const isInCart = cart.includes(p.id);
          return (
            <button key={p.id} onClick={() => setSelectedProduct(p.id)}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-left transition-transform active:scale-95">
              <div className="h-24 flex items-center justify-center text-4xl relative"
                style={{ background: `linear-gradient(135deg,${p.accentColor}10,${p.accentColor}25)` }}>
                {p.emoji}
                {ptRecommendedIds.includes(p.id) && (
                  <span className="absolute top-2 right-2 text-xs px-1.5 py-0.5 rounded-full text-white font-bold"
                    style={{ background: p.accentColor, fontSize: "8px" }}>PT推奨</span>
                )}
                {isInCart && (
                  <span className="absolute top-2 left-2 w-5 h-5 rounded-full bg-green-400 flex items-center justify-center">
                    <Check size={10} className="text-white" />
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="text-slate-800 text-xs font-semibold leading-tight mb-1.5">{p.name}</p>
                <div className="flex items-center gap-0.5 mb-1.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={9} style={{ color:"#fbbf24", fill: i<=Math.round(p.rating)?"#fbbf24":"none" }} />)}
                  <span className="text-slate-400 ml-0.5" style={{ fontSize:"9px" }}>{p.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-300 text-xs line-through">¥{p.originalPrice.toLocaleString()}</p>
                    <p className="font-bold text-sm" style={{ color: p.accentColor }}>¥{p.price.toLocaleString()}</p>
                  </div>
                  {p.subscriptionPrice && (
                    <span className="text-green-600 bg-green-50 px-1.5 py-0.5 rounded-md font-medium" style={{ fontSize: "8px" }}>定期あり</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-center text-slate-300 mt-4 mx-4" style={{ fontSize: "9px" }}>
        ※商品は食品・雑貨です。治療効果を保証するものではありません。ご購入は任意です。
      </p>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  マイページタブ
// ════════════════════════════════════════════════════════════════
function MyPageTab({ data }) {
  const [showQR, setShowQR] = useState(false);
  const [expandedHistory, setExpandedHistory] = useState(null);

  return (
    <div className="space-y-4 pb-4">
      {/* デジタル診察券 */}
      <div className="mx-4 rounded-2xl overflow-hidden shadow-lg" style={{ minHeight: 170 }}>
        <div className="absolute inset-0 rounded-2xl pointer-events-none" />
        <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: 170 }}>
          {/* 表面 */}
          <div className="absolute inset-0 transition-opacity duration-500"
            style={{ background: "linear-gradient(135deg,#1e3a5f,#2563eb,#3b82f6)", opacity: showQR ? 0 : 1, pointerEvents: showQR ? "none" : "auto" }}>
            <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full opacity-10 bg-white" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-10 bg-white" />
            <div className="relative p-5 flex flex-col h-full" style={{ minHeight: 170 }}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <ShieldCheck size={11} className="text-blue-200" />
                    <span className="text-blue-200 text-xs tracking-wider font-medium">PATIENT CARD</span>
                  </div>
                  <h2 className="text-white text-xl font-bold">{data.patient.name} 様</h2>
                  <p className="text-blue-200 text-sm">担当：{data.pt.name} 先生</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <User size={26} className="text-white" />
                </div>
              </div>
              <div className="flex justify-between items-end mt-auto">
                <div>
                  <p className="text-blue-300 text-xs mb-0.5">診察券番号</p>
                  <p className="text-white text-lg font-mono font-bold tracking-widest">{data.patient.cardNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-300 text-xs mb-0.5">登録日</p>
                  <p className="text-white text-sm">{data.patient.joinDate}</p>
                </div>
              </div>
            </div>
          </div>
          {/* QR面 */}
          <div className="absolute inset-0 bg-white flex flex-col items-center justify-center transition-opacity duration-500"
            style={{ opacity: showQR ? 1 : 0, pointerEvents: showQR ? "auto" : "none", minHeight: 170 }}>
            <p className="text-slate-400 text-xs tracking-wider mb-3">受付でスキャン</p>
            <div className="p-2 rounded-xl border-2 border-slate-100 shadow-sm">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${data.patient.cardNumber}&color=1e3a5f&bgcolor=ffffff&margin=2`}
                alt="QR" className="w-28 h-28" />
            </div>
            <p className="text-slate-500 text-sm font-mono font-bold mt-3 tracking-widest">{data.patient.cardNumber}</p>
          </div>
          {/* トグルボタン */}
          <button onClick={() => setShowQR(!showQR)}
            className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium shadow-md"
            style={{ background: showQR ? "#1e3a5f" : "rgba(255,255,255,0.25)", color: "#fff" }}>
            {showQR ? <><X size={11} />閉じる</> : <><QrCode size={11} />QR表示</>}
          </button>
        </div>
      </div>

      {/* 基本情報 */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="text-slate-700 text-sm font-bold mb-3">プロフィール</p>
        <div className="space-y-2.5">
          {[
            { label: "お名前", value: data.patient.name },
            { label: "症状", value: data.patient.condition },
            { label: "初回登録", value: data.patient.joinDate },
            { label: "担当PT", value: `${data.pt.name} 先生` },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0">
              <p className="text-slate-400 text-xs">{item.label}</p>
              <p className="text-slate-700 text-xs font-medium">{item.value}</p>
            </div>
          ))}
        </div>
        <button className="mt-3 w-full py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium flex items-center justify-center gap-1.5">
          <Settings size={13} /> プロフィールを編集
        </button>
      </div>

      {/* 過去の相談履歴 */}
      <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-slate-700 text-sm font-bold">相談履歴</p>
          <span className="text-blue-500 text-xs font-medium">{data.consultationHistory.length}件</span>
        </div>
        <div className="space-y-2">
          {data.consultationHistory.map(c => (
            <div key={c.id}>
              <button onClick={() => setExpandedHistory(expandedHistory === c.id ? null : c.id)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 text-left">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={13} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-slate-700 text-xs font-semibold">{c.date}</p>
                    <p className="text-slate-400 text-xs">{c.type} ／ {c.ptName} PT</p>
                  </div>
                </div>
                <ChevronRight size={14} className="text-slate-300 transition-transform"
                  style={{ transform: expandedHistory === c.id ? "rotate(90deg)" : "rotate(0)" }} />
              </button>
              {expandedHistory === c.id && (
                <div className="mx-1 mt-1 p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <FileText size={11} className="text-blue-400" />
                    <p className="text-blue-600 text-xs font-semibold">フォローアップレポート</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">{c.reportText}</p>
                  <p className="text-slate-300 text-xs mt-2">
                    ※本レポートはPTの提案です。医師の診断に代わるものではありません。
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  ボトムナビゲーション
// ════════════════════════════════════════════════════════════════
const NAV_TABS = [
  { id: "home",  label: "ホーム",  Icon: Home },
  { id: "score", label: "スコア記録", Icon: Activity },
  { id: "store", label: "ストア",  Icon: ShoppingBag },
  { id: "mypage",label: "マイページ", Icon: User },
];

function BottomNav({ activeTab, onTabChange, cartCount }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-40"
      style={{ boxShadow: "0 -4px 16px rgba(0,0,0,0.06)", maxWidth: 430, margin: "0 auto", left: "50%", transform: "translateX(-50%)", width: "100%" }}>
      <div className="flex items-center justify-around px-2 py-2 pb-3">
        {NAV_TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button key={id} onClick={() => onTabChange(id)}
              className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl transition-all relative"
              style={{ color: isActive ? "#2563eb" : "#94a3b8", background: isActive ? "#eff6ff" : "transparent" }}>
              {id === "store" && cartCount > 0 && (
                <span className="absolute -top-0.5 right-2.5 w-4 h-4 bg-red-400 rounded-full text-white text-xs flex items-center justify-center font-bold" style={{ fontSize: "9px" }}>{cartCount}</span>
              )}
              <Icon size={20} />
              <span className="text-xs font-medium" style={{ fontSize: "10px" }}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  メインエクスポート
// ════════════════════════════════════════════════════════════════
export default function PatientApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const data = SHARED_DATA;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = useCallback((productId) => {
    if (!cart.includes(productId)) {
      setCart(prev => [...prev, productId]);
      const p = data.products.find(x => x.id === productId);
      showToast(`「${p.name}」をカートに追加しました`);
    }
  }, [cart, data.products]);

  const handleLogSaved = useCallback(() => {
    showToast("スコアを記録しました ✓");
  }, []);

  const ptRecommendedIds = data.products.filter(p => p.ptRecommended).map(p => p.id);

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", maxWidth: 430, margin: "0 auto", fontFamily: "-apple-system,BlinkMacSystemFont,'Hiragino Sans',sans-serif", position: "relative" }}>
      {/* トースト */}
      {toast && (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 100, padding: "12px 20px", borderRadius: 16, background: "linear-gradient(135deg,#1e3a5f,#2563eb)", color: "#fff", fontSize: 12, fontWeight: 600, boxShadow: "0 8px 28px rgba(37,99,235,0.4)", whiteSpace: "nowrap", maxWidth: "90%" }}>
          {toast}
        </div>
      )}

      {/* ヘッダー */}
      <header className="px-4 pt-12 pb-4 flex items-center justify-between"
        style={{ background: "linear-gradient(to bottom,#f0f5ff,#f8fafc)", position: "sticky", top: 0, zIndex: 30 }}>
        <div>
          <p className="text-slate-400 text-xs">
            {{home:"ホーム", score:"スコア記録", store:"ストア", mypage:"マイページ"}[activeTab]}
          </p>
          <h1 className="text-slate-800 text-lg font-bold">
            {activeTab === "home" ? `${data.patient.nameShort} さん 👋` :
             activeTab === "score" ? "今日のスコアを記録" :
             activeTab === "store" ? "セルフケアストア" : "マイページ"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="relative w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
            <Bell size={18} className="text-slate-500" />
            {data.ptMessage.unread && <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-400 rounded-full border-2 border-white" />}
          </button>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm"
            style={{ background: "linear-gradient(135deg,#3b82f6,#1e40af)" }}>
            吉
          </div>
        </div>
      </header>

      {/* タブコンテンツ */}
      <main style={{ paddingBottom: 80 }}>
        {activeTab === "home"  && <HomeTab  data={data} onSwitchTab={setActiveTab} addToCart={addToCart} />}
        {activeTab === "score" && <ScoreTab data={data} onLogSaved={handleLogSaved} />}
        {activeTab === "store" && <StoreTab products={data.products} ptRecommendedIds={ptRecommendedIds} cart={cart} onAddToCart={addToCart} />}
        {activeTab === "mypage"&& <MyPageTab data={data} />}
      </main>

      {/* ボトムナビ */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} cartCount={cart.length} />
    </div>
  );
}
