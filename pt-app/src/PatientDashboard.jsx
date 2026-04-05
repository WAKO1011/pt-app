import { useState, useCallback } from "react";
import {
  QrCode, Bell, ChevronRight, Activity, Star, Clock,
  Calendar, Check, User, ShieldCheck, RefreshCw, X,
  Zap, ArrowRight, Heart, Package
} from "lucide-react";

// ─── VASスコアの設定 ───────────────────────────────────────────
const VAS_CONFIG = [
  { max: 0,  label: "痛みなし",   emoji: "😊", color: "#22c55e" },
  { max: 2,  label: "ほぼない",   emoji: "🙂", color: "#84cc16" },
  { max: 4,  label: "軽度",       emoji: "😐", color: "#eab308" },
  { max: 6,  label: "中程度",     emoji: "😟", color: "#f97316" },
  { max: 8,  label: "かなり強い", emoji: "😣", color: "#ef4444" },
  { max: 10, label: "耐えられない", emoji: "😭", color: "#b91c1c" },
];

function getVasInfo(score) {
  return VAS_CONFIG.find((c) => score <= c.max) ?? VAS_CONFIG[VAS_CONFIG.length - 1];
}

// ─── 診察券カードコンポーネント ────────────────────────────────
function PatientCard({ showQR, onToggle }) {
  return (
    <div className="relative mx-4 rounded-2xl overflow-hidden shadow-lg" style={{ minHeight: 176 }}>
      {/* カード表面：診察券情報 */}
      <div
        className="absolute inset-0 rounded-2xl transition-all duration-500"
        style={{
          background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 60%, #3b82f6 100%)",
          opacity: showQR ? 0 : 1,
          pointerEvents: showQR ? "none" : "auto",
        }}
      >
        {/* 背景の装飾円 */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10 bg-white" />
        <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full opacity-10 bg-white" />

        <div className="relative p-5 h-full flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <ShieldCheck size={12} className="text-blue-200" />
                <span className="text-blue-200 text-xs font-medium tracking-wider">PATIENT CARD</span>
              </div>
              <h2 className="text-white text-xl font-bold tracking-wide">吉村　和紘 様</h2>
              <p className="text-blue-200 text-sm mt-0.5">担当PT：田中 大輔 先生</p>
            </div>
            <div className="bg-white/20 rounded-xl p-2.5">
              <User size={28} className="text-white" />
            </div>
          </div>

          <div className="flex items-end justify-between mt-4">
            <div>
              <p className="text-blue-300 text-xs mb-0.5">診察券番号</p>
              <p className="text-white text-lg font-mono font-bold tracking-widest">PT-000247</p>
            </div>
            <div className="text-right">
              <p className="text-blue-300 text-xs mb-0.5">初回登録</p>
              <p className="text-white text-sm font-medium">2025.11.01</p>
            </div>
          </div>
        </div>
      </div>

      {/* カード裏面：QRコード */}
      <div
        className="absolute inset-0 rounded-2xl bg-white flex flex-col items-center justify-center transition-all duration-500"
        style={{ opacity: showQR ? 1 : 0, pointerEvents: showQR ? "auto" : "none" }}
      >
        <p className="text-slate-400 text-xs font-medium tracking-wider mb-3">受付でスキャン</p>
        <div className="p-2 rounded-xl border-2 border-slate-100 shadow-sm">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=PT-000247&color=1e3a5f&bgcolor=ffffff&margin=2`}
            alt="診察券QRコード"
            className="w-28 h-28"
          />
        </div>
        <p className="text-slate-500 text-sm font-mono font-bold mt-3 tracking-widest">PT-000247</p>
      </div>

      {/* QR切り替えボタン */}
      <button
        onClick={onToggle}
        className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 shadow-md"
        style={{
          background: showQR ? "#1e3a5f" : "rgba(255,255,255,0.25)",
          color: showQR ? "#ffffff" : "#ffffff",
          backdropFilter: "blur(4px)",
        }}
      >
        {showQR ? (
          <><X size={11} /> 閉じる</>
        ) : (
          <><QrCode size={11} /> QR表示</>
        )}
      </button>
    </div>
  );
}

// ─── VASスライダーコンポーネント ───────────────────────────────
function VasSlider({ value, onChange, onSave, saved }) {
  const info = getVasInfo(value);
  const pct = (value / 10) * 100;

  return (
    <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
            <Activity size={16} className="text-red-400" />
          </div>
          <div>
            <p className="text-slate-800 text-sm font-semibold">今日の痛みレベル</p>
            <p className="text-slate-400 text-xs">{new Date().toLocaleDateString("ja-JP", { month: "long", day: "numeric", weekday: "short" })}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-3xl">{info.emoji}</span>
        </div>
      </div>

      {/* スコア表示 */}
      <div className="flex items-end gap-1 mb-3">
        <span className="text-4xl font-bold" style={{ color: info.color }}>
          {value}
        </span>
        <span className="text-slate-400 text-lg mb-1">/10</span>
        <span className="ml-2 mb-1.5 text-sm font-medium px-2.5 py-0.5 rounded-full"
          style={{ background: info.color + "18", color: info.color }}>
          {info.label}
        </span>
      </div>

      {/* スライダー */}
      <div className="relative mb-2">
        <div className="relative h-3 rounded-full overflow-hidden mb-1"
          style={{ background: "linear-gradient(to right, #22c55e, #eab308, #ef4444)" }}>
          <div
            className="absolute inset-y-0 right-0 bg-slate-100 opacity-60 rounded-r-full transition-all"
            style={{ left: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={10}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-3"
          style={{ touchAction: "none" }}
        />
        {/* カスタムつまみ */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 border-white shadow-lg transition-all duration-150"
          style={{ left: `calc(${pct}% - 12px)`, background: info.color }}
        />
      </div>

      {/* 目盛り */}
      <div className="flex justify-between px-0.5 mb-4">
        {[0, 2, 4, 6, 8, 10].map((n) => (
          <span key={n} className="text-xs text-slate-300 font-medium">{n}</span>
        ))}
      </div>

      {/* 保存ボタン */}
      <button
        onClick={onSave}
        className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
        style={{
          background: saved
            ? "linear-gradient(135deg, #22c55e, #16a34a)"
            : "linear-gradient(135deg, #1e3a5f, #2563eb)",
          color: "#ffffff",
          boxShadow: saved ? "0 4px 12px rgba(34,197,94,0.3)" : "0 4px 12px rgba(37,99,235,0.3)",
        }}
      >
        {saved ? (
          <><Check size={16} /> 記録しました！</>
        ) : (
          <>今日のログを保存する</>
        )}
      </button>
    </div>
  );
}

// ─── PT推薦商品カードコンポーネント ───────────────────────────
function RecommendationCard() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="mx-4">
      {/* セクションヘッダー */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-5 rounded-full" style={{ background: "linear-gradient(to bottom, #2563eb, #7c3aed)" }} />
          <h3 className="text-slate-700 text-sm font-bold">担当PTからのパーソナル・アドバイス</h3>
        </div>
        <button className="text-blue-500 text-xs font-medium flex items-center gap-0.5">
          すべて見る <ChevronRight size={13} />
        </button>
      </div>

      {/* 商品カード */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* PTコメントバナー */}
        <div className="px-4 py-3 flex items-center gap-3"
          style={{ background: "linear-gradient(135deg, #eff6ff, #f0fdf4)" }}>
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow">
              田
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 rounded-full border-2 border-white" />
          </div>
          <div>
            <p className="text-slate-700 text-xs font-semibold">田中 大輔 PT より</p>
            <p className="text-slate-500 text-xs leading-relaxed mt-0.5">
              「膝の炎症が続いているので、こちらのゼリーを試してみてください。回復サポートに効果的です。」
            </p>
          </div>
        </div>

        {/* 商品情報 */}
        <div className="p-4 flex gap-4">
          {/* 商品画像プレースホルダー */}
          <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden relative"
            style={{ background: "linear-gradient(135deg, #dbeafe, #e0f2fe)" }}>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Zap size={24} className="text-blue-400 mb-0.5" />
              <span className="text-blue-300 text-xs font-medium">JELLY</span>
            </div>
            {/* バッジ */}
            <div className="absolute top-1 left-1 bg-orange-400 text-white text-xs px-1.5 py-0.5 rounded-md font-bold">
              NEW
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-xs mb-0.5">輸入リカバリーサプリ</p>
                <h4 className="text-slate-800 text-sm font-bold leading-tight">
                  プロ・リカバリー<br />ゼリー ベリー味
                </h4>
              </div>
              <button onClick={() => setLiked(!liked)}
                className="p-1.5 rounded-full transition-all"
                style={{ background: liked ? "#fee2e2" : "#f8fafc" }}>
                <Heart size={14} style={{ color: liked ? "#ef4444" : "#cbd5e1", fill: liked ? "#ef4444" : "none" }} />
              </button>
            </div>

            {/* 評価 */}
            <div className="flex items-center gap-1 mt-1.5 mb-2">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={11} style={{ color: "#fbbf24", fill: i <= 4 ? "#fbbf24" : "none" }} />
              ))}
              <span className="text-slate-400 text-xs ml-1">4.3 (128件)</span>
            </div>

            {/* 成分ハイライト */}
            <div className="flex flex-wrap gap-1 mb-2">
              {["グルコサミン", "コラーゲン", "CoQ10"].map(tag => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-xs line-through mr-1">¥4,980</span>
                <span className="text-blue-600 text-base font-bold">¥3,980</span>
                <span className="text-slate-400 text-xs ml-0.5">税込</span>
              </div>
            </div>
          </div>
        </div>

        {/* アクションボタン */}
        <div className="px-4 pb-4 flex gap-2">
          <button className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors">
            <Package size={14} /> 詳細を見る
          </button>
          <button className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-all"
            style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
            カートに追加 <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 過去ログサマリーコンポーネント ───────────────────────────
function RecentLogs() {
  const logs = [
    { date: "4/4 (金)", vas: 6, color: "#f97316" },
    { date: "4/3 (木)", vas: 7, color: "#ef4444" },
    { date: "4/2 (水)", vas: 5, color: "#eab308" },
    { date: "4/1 (火)", vas: 4, color: "#eab308" },
    { date: "3/31 (月)", vas: 7, color: "#ef4444" },
    { date: "3/30 (日)", vas: 8, color: "#b91c1c" },
    { date: "3/29 (土)", vas: 6, color: "#f97316" },
  ];
  const maxVas = 10;

  return (
    <div className="mx-4 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
            <Activity size={16} className="text-purple-400" />
          </div>
          <p className="text-slate-700 text-sm font-semibold">痛みの推移（直近7日）</p>
        </div>
        <button className="text-blue-500 text-xs font-medium flex items-center gap-0.5">
          詳細 <ChevronRight size={13} />
        </button>
      </div>

      {/* ミニバーチャート */}
      <div className="flex items-end justify-between gap-1 h-20">
        {logs.map((log, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full rounded-t-md transition-all duration-500"
              style={{
                height: `${(log.vas / maxVas) * 64}px`,
                background: log.color,
                opacity: i === 0 ? 0.5 : 1,
              }}
            />
            <span className="text-slate-400 text-xs" style={{ fontSize: "9px" }}>
              {log.date.split(" ")[0]}
            </span>
          </div>
        ))}
      </div>

      {/* 平均値 */}
      <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between">
        <span className="text-slate-400 text-xs">7日間平均</span>
        <span className="text-slate-700 text-sm font-bold">
          VAS <span className="text-orange-500">6.1</span> / 10
        </span>
      </div>
    </div>
  );
}

// ─── フローティング予約ボタン ──────────────────────────────────
function FloatingBookingButton({ onClick }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-4 flex flex-col items-end gap-2 z-50">
      {/* 時間選択オプション */}
      {expanded && (
        <div className="flex flex-col gap-2 mb-1">
          {[
            { label: "20分相談", price: "¥3,900", highlight: true },
            { label: "10分相談", price: "¥2,200", highlight: false },
          ].map((opt) => (
            <button
              key={opt.label}
              onClick={() => { setExpanded(false); onClick && onClick(opt.label); }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl text-sm font-semibold transition-all"
              style={{
                background: opt.highlight
                  ? "linear-gradient(135deg, #1e3a5f, #2563eb)"
                  : "#ffffff",
                color: opt.highlight ? "#ffffff" : "#1e3a5f",
                border: opt.highlight ? "none" : "2px solid #e2e8f0",
                boxShadow: opt.highlight
                  ? "0 8px 24px rgba(37,99,235,0.4)"
                  : "0 4px 16px rgba(0,0,0,0.12)",
              }}
            >
              <Clock size={16} />
              <span>{opt.label}</span>
              <span className="text-xs opacity-70 ml-1">{opt.price}</span>
            </button>
          ))}
        </div>
      )}

      {/* メインボタン */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-bold text-sm text-white transition-all duration-300"
        style={{
          background: expanded
            ? "linear-gradient(135deg, #475569, #64748b)"
            : "linear-gradient(135deg, #1e3a5f, #2563eb)",
          boxShadow: expanded
            ? "0 4px 16px rgba(0,0,0,0.2)"
            : "0 8px 28px rgba(37,99,235,0.45)",
          transform: expanded ? "scale(0.98)" : "scale(1)",
        }}
      >
        {expanded ? (
          <><X size={18} /> 閉じる</>
        ) : (
          <><Calendar size={18} /> オンライン相談を予約</>
        )}
      </button>
    </div>
  );
}

// ─── メインダッシュボード ──────────────────────────────────────
export default function PatientDashboard() {
  const [showQR, setShowQR] = useState(false);
  const [vasScore, setVasScore] = useState(5);
  const [vasSaved, setVasSaved] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleSaveVas = useCallback(() => {
    setVasSaved(true);
    setNotification(`VAS ${vasScore} を記録しました`);
    setTimeout(() => {
      setVasSaved(false);
      setNotification(null);
    }, 3000);
  }, [vasScore]);

  const handleBooking = useCallback((type) => {
    setNotification(`${type}の予約ページへ移動します`);
    setTimeout(() => setNotification(null), 3000);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* トースト通知 */}
      {notification && (
        <div
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl text-white text-sm font-semibold flex items-center gap-2 shadow-xl transition-all"
          style={{
            background: "linear-gradient(135deg, #1e3a5f, #2563eb)",
            boxShadow: "0 8px 28px rgba(37,99,235,0.4)",
          }}
        >
          <Check size={16} /> {notification}
        </div>
      )}

      {/* ─── ヘッダー ───────────────────────────────────────── */}
      <header className="px-4 pt-12 pb-4 flex items-center justify-between"
        style={{ background: "linear-gradient(to bottom, #f8faff, #f1f5f9)" }}>
        <div>
          <p className="text-slate-400 text-xs font-medium">おはようございます</p>
          <h1 className="text-slate-800 text-lg font-bold">吉村 さん 👋</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="relative w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center">
            <Bell size={18} className="text-slate-500" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-400 rounded-full border-2 border-white" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
            吉
          </div>
        </div>
      </header>

      {/* ─── スクロールコンテンツ ────────────────────────────── */}
      <main className="pb-32 space-y-5">

        {/* 1. デジタル診察券 */}
        <PatientCard showQR={showQR} onToggle={() => setShowQR(!showQR)} />

        {/* 2. VASスライダー */}
        <VasSlider
          value={vasScore}
          onChange={setVasScore}
          onSave={handleSaveVas}
          saved={vasSaved}
        />

        {/* 直近の痛み推移 */}
        <RecentLogs />

        {/* 3. PT推薦商品 */}
        <RecommendationCard />

        {/* フッタースペーサー */}
        <div className="h-4" />
      </main>

      {/* 4. フローティング予約ボタン */}
      <FloatingBookingButton onClick={handleBooking} />
    </div>
  );
}
