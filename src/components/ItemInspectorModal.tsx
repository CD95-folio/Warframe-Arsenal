import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Sparkles,
  MapPin,
  Coins,
  Cpu,
  ShieldCheck,
  Lightbulb,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import { resolveItemKnowledge } from '../data/itemAcquisitionCatalog';

interface ItemInspectorModalProps {
  isLightTheme?: boolean;
}

export const ItemInspectorModal: React.FC<ItemInspectorModalProps> = ({
  isLightTheme = false,
}) => {
  const { lang, tr } = useLanguage();
  const { activeItem, closeItemInspector } = useItemInspector();
  const [imgFailed, setImgFailed] = useState(false);

  const info = activeItem ? resolveItemKnowledge(activeItem, lang) : null;

  useEffect(() => {
    setImgFailed(false);
  }, [info?.id, info?.imageUrl]);

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        closeItemInspector();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [activeItem, closeItemInspector]);

  if (!activeItem || !info || typeof document === 'undefined') return null;

  return createPortal(
    <div
      data-testid="item-inspector-modal"
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
      className="no-print fixed inset-0 z-[9990] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={closeItemInspector}
    >
      <div
        className={`w-full max-w-2xl rounded-2xl border-2 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col ${
          isLightTheme
            ? 'bg-white border-[#b48324] text-slate-900 shadow-slate-900/20'
            : 'bg-[#070b12] border-[#c5a059] text-white shadow-[0_0_45px_rgba(197,160,89,0.28)]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div
          className={`p-4 sm:p-5 border-b flex items-start justify-between gap-4 ${
            isLightTheme
              ? 'bg-gradient-to-r from-amber-50/80 via-white to-sky-50/70 border-slate-200'
              : 'bg-gradient-to-r from-[#111927] via-[#090e17] to-[#131926] border-white/10'
          }`}
        >
          <div className="flex items-start space-x-3.5 min-w-0">
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 flex items-center justify-center overflow-hidden p-1.5 shrink-0 shadow-lg ${
                isLightTheme
                  ? 'bg-slate-900 border-[#b48324]'
                  : 'bg-[#04070d] border-[#c5a059]'
              }`}
            >
              {info.imageUrl && !imgFailed ? (
                <img
                  src={info.imageUrl}
                  alt={info.title}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-contain filter drop-shadow-[0_2px_6px_rgba(0,229,255,0.45)]"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <Sparkles className="w-8 h-8 text-[#ffd54f]" />
              )}
            </div>

            <div className="min-w-0">
              <span
                className={`text-[10px] font-chakra font-bold uppercase tracking-widest block ${
                  isLightTheme ? 'text-amber-800' : 'text-[#e6c175]'
                }`}
              >
                {tr('inspector.kicker')}
              </span>
              <h3
                className={`font-chakra text-xl sm:text-2xl font-black uppercase tracking-wider truncate mt-0.5 ${
                  isLightTheme ? 'text-slate-900' : 'text-white'
                }`}
              >
                {info.title}
              </h3>

              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span
                  className={`text-[10px] font-chakra font-bold px-2 py-0.5 rounded border uppercase ${
                    isLightTheme
                      ? 'bg-sky-100 text-sky-900 border-sky-300'
                      : 'bg-[#00e5ff]/15 text-[#00e5ff] border-[#00e5ff]/40'
                  }`}
                >
                  {info.categoryBadge}
                </span>
                {info.rarityBadge && (
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
                      isLightTheme
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-[#c5a059]/20 text-[#ffd54f] border-[#c5a059]/40'
                    }`}
                  >
                    {info.rarityBadge}
                  </span>
                )}
                {info.polarityLabel && (
                  <span
                    className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                      isLightTheme
                        ? 'bg-slate-100 text-slate-800 border-slate-300'
                        : 'bg-white/10 text-slate-200 border-white/15'
                    }`}
                  >
                    {tr('inspector.polarityLabel')} {info.polarityLabel}
                  </span>
                )}
                {info.drainLabel && (
                  <span
                    className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                      isLightTheme
                        ? 'bg-slate-100 text-slate-800 border-slate-300'
                        : 'bg-white/10 text-slate-200 border-white/15'
                    }`}
                  >
                    {tr('inspector.drainLabel')} {info.drainLabel}
                  </span>
                )}
                {info.rankLabel && (
                  <span
                    className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                      isLightTheme
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : 'bg-emerald-950/60 text-[#00ff88] border-emerald-500/40'
                    }`}
                  >
                    {tr('inspector.rankLabel')} {info.rankLabel}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={closeItemInspector}
            aria-label={tr('inspector.closeAria')}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
              isLightTheme
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                : 'bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border-white/10'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Details Body */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto text-xs">
          {/* 1. Cosa Fa (Effetto Tecnico) */}
          <div
            className={`p-3.5 rounded-xl border space-y-1.5 ${
              isLightTheme
                ? 'bg-sky-50/70 border-sky-300 text-slate-800'
                : 'bg-[#0a1320] border-cyan-500/35 text-slate-200'
            }`}
          >
            <div
              className={`flex items-center space-x-1.5 font-chakra font-bold uppercase tracking-wider text-xs ${
                isLightTheme ? 'text-sky-900' : 'text-[#00e5ff]'
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>{tr('inspector.whatItDoes')}</span>
            </div>
            <p className="text-xs sm:text-[13px] leading-relaxed font-sans font-medium">
              {info.whatItDoes}
            </p>
          </div>

          {/* 2. Ruolo Tattico & Sinergia */}
          <div
            className={`p-3.5 rounded-xl border space-y-1.5 ${
              isLightTheme
                ? 'bg-slate-50 border-slate-300 text-slate-800'
                : 'bg-black/60 border-white/10 text-slate-300'
            }`}
          >
            <div
              className={`flex items-center space-x-1.5 font-chakra font-bold uppercase tracking-wider text-xs ${
                isLightTheme ? 'text-amber-800' : 'text-[#ffd54f]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{tr('inspector.tacticalRole')}</span>
            </div>
            <p className="text-xs leading-relaxed font-sans">{info.tacticalRole}</p>
          </div>

          {/* 3. Dove Trovarlo / Acquisition */}
          <div
            className={`p-3.5 rounded-xl border space-y-2 ${
              isLightTheme
                ? 'bg-emerald-50/70 border-emerald-300 text-slate-800'
                : 'bg-[#071510] border-emerald-500/35 text-emerald-100'
            }`}
          >
            <div
              className={`flex items-center space-x-1.5 font-chakra font-bold uppercase tracking-wider text-xs ${
                isLightTheme ? 'text-emerald-900' : 'text-[#00ff88]'
              }`}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{tr('inspector.whereToGet')}</span>
            </div>
            <ul className="space-y-1.5 pl-4 list-disc font-sans text-xs leading-relaxed">
              {info.whereToGet.map((source, idx) => (
                <li key={idx}>{source}</li>
              ))}
            </ul>
          </div>

          {/* 4. Warframe.market Value & Farming Tip */}
          <div
            className={`p-3.5 rounded-xl border space-y-2 ${
              isLightTheme
                ? 'bg-amber-50/70 border-amber-300 text-slate-800'
                : 'bg-[#141008] border-[#c5a059]/40 text-amber-100'
            }`}
          >
            <div
              className={`flex items-center space-x-1.5 font-chakra font-bold uppercase tracking-wider text-xs ${
                isLightTheme ? 'text-amber-900' : 'text-[#ffd54f]'
              }`}
            >
              <Coins className="w-4 h-4 shrink-0" />
              <span>{tr('inspector.marketAndTips')}</span>
            </div>
            <p className="font-mono font-bold text-xs">{info.marketValue}</p>
            {info.farmingTip && (
              <p
                className={`text-[11px] leading-relaxed flex items-start gap-1.5 pt-1 border-t ${
                  isLightTheme ? 'border-amber-200 text-slate-700' : 'border-white/10 text-slate-300'
                }`}
              >
                <Lightbulb className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isLightTheme ? 'text-amber-700' : 'text-[#ffd54f]'}`} />
                <span>{info.farmingTip}</span>
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className={`px-4 py-3 border-t flex items-center justify-between gap-3 text-[11px] ${
            isLightTheme
              ? 'bg-slate-50 border-slate-200 text-slate-600'
              : 'bg-[#04070d] border-white/10 text-slate-400'
          }`}
        >
          <span className="leading-snug font-sans">{tr('inspector.clickHintFooter')}</span>
          <button
            type="button"
            onClick={closeItemInspector}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black font-chakra font-bold text-xs uppercase tracking-wider cursor-pointer shrink-0 shadow"
          >
            {tr('inspector.closeBtn')}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
