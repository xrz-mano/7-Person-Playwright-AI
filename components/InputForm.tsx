import React from 'react';
import { ScriptOptions } from '../types';
import { GENRES, TONES, DURATIONS } from '../constants';
import { Wand2, LayoutTemplate, Timer, AlignLeft, MapPin } from 'lucide-react';

interface InputFormProps {
  options: ScriptOptions;
  setOptions: React.Dispatch<React.SetStateAction<ScriptOptions>>;
  onGenerate: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ options, setOptions, onGenerate, isLoading }) => {
  
  const handleChange = (field: keyof ScriptOptions, value: string) => {
    setOptions(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-theater-800 rounded-xl p-6 shadow-xl border border-theater-700 h-full flex flex-col">
      <h2 className="text-2xl font-serif text-theater-gold mb-6 flex items-center gap-2 border-b border-theater-700 pb-4">
        <LayoutTemplate className="w-6 h-6" />
        创作配置
      </h2>

      <div className="space-y-6 flex-grow overflow-y-auto pr-2 script-scroll">
        {/* Genre Selection */}
        <div className="space-y-3">
          <label className="text-theater-100 font-semibold block text-sm uppercase tracking-wider">剧本类型</label>
          <div className="grid grid-cols-2 gap-3">
            {GENRES.map((genre) => {
              const Icon = genre.icon;
              const isSelected = options.genre === genre.label;
              return (
                <button
                  key={genre.id}
                  onClick={() => handleChange('genre', genre.label)}
                  className={`p-3 rounded-lg text-left transition-all duration-200 border ${
                    isSelected
                      ? 'bg-theater-500 border-theater-500 text-white shadow-lg shadow-theater-500/30'
                      : 'bg-theater-900 border-theater-700 text-gray-400 hover:border-theater-500 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={18} />
                    <span className="font-bold">{genre.label}</span>
                  </div>
                  <p className="text-xs opacity-80 line-clamp-1">{genre.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tone & Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-theater-100 font-semibold text-sm flex items-center gap-2">
              <AlignLeft size={16} /> 情感基调
            </label>
            <select
              value={options.tone}
              onChange={(e) => handleChange('tone', e.target.value)}
              className="w-full bg-theater-900 border border-theater-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-theater-500 focus:border-transparent outline-none"
            >
              <option value="" disabled>选择基调...</option>
              {TONES.map(t => <option key={t.id} value={t.label}>{t.label}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-theater-100 font-semibold text-sm flex items-center gap-2">
              <Timer size={16} /> 预计时长
            </label>
            <select
              value={options.duration}
              onChange={(e) => handleChange('duration', e.target.value)}
              className="w-full bg-theater-900 border border-theater-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-theater-500 focus:border-transparent outline-none"
            >
              <option value="" disabled>选择时长...</option>
              {DURATIONS.map(d => <option key={d.id} value={d.label}>{d.label}</option>)}
            </select>
          </div>
        </div>

        {/* Setting */}
        <div className="space-y-2">
          <label className="text-theater-100 font-semibold text-sm flex items-center gap-2">
            <MapPin size={16} /> 场景设定 (选填)
          </label>
          <input
            type="text"
            value={options.setting}
            onChange={(e) => handleChange('setting', e.target.value)}
            placeholder="例如：火星基地、或者是古代皇宫..."
            className="w-full bg-theater-900 border border-theater-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-theater-500 focus:border-transparent outline-none placeholder-gray-600"
          />
        </div>

        {/* Custom Prompt */}
        <div className="space-y-2">
          <label className="text-theater-100 font-semibold text-sm flex items-center gap-2">
            <Wand2 size={16} /> 额外灵感 / 剧情关键词
          </label>
          <textarea
            value={options.customPrompt}
            onChange={(e) => handleChange('customPrompt', e.target.value)}
            placeholder="有什么特别想要的情节吗？例如：结局必须反转、大家发现其实都是在做梦..."
            rows={3}
            className="w-full bg-theater-900 border border-theater-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-theater-500 focus:border-transparent outline-none resize-none placeholder-gray-600"
          />
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-theater-700">
        <button
          onClick={onGenerate}
          disabled={isLoading || !options.genre || !options.tone || !options.duration}
          className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
            isLoading || !options.genre || !options.tone || !options.duration
              ? 'bg-theater-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-theater-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-500/30 hover:scale-[1.02]'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              正在构思剧本...
            </>
          ) : (
            <>
              <Wand2 size={20} /> 开始创作剧本
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputForm;
