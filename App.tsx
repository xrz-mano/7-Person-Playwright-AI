import React, { useState } from 'react';
import { ScriptOptions, GenerationStatus } from './types';
import { generatePlayScript } from './services/geminiService';
import InputForm from './components/InputForm';
import ScriptDisplay from './components/ScriptDisplay';
import { Sparkles, Users } from 'lucide-react';

const App: React.FC = () => {
  const [options, setOptions] = useState<ScriptOptions>({
    genre: '',
    tone: '',
    setting: '',
    customPrompt: '',
    duration: '',
  });

  const [scriptContent, setScriptContent] = useState<string>('');
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async () => {
    setStatus(GenerationStatus.LOADING);
    setErrorMsg(null);
    setScriptContent('');

    try {
      const script = await generatePlayScript(options);
      setScriptContent(script);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      setErrorMsg(err.message || "生成过程中发生未知错误");
      setStatus(GenerationStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-theater-900 text-gray-100 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-theater-800 border-b border-theater-700 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-theater-500 p-2 rounded-lg">
              <Users className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-theater-gold leading-none">七人剧场</h1>
              <p className="text-xs text-theater-100 opacity-60 mt-1">7-Person Playwright AI</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm text-gray-400">
             <span className="flex items-center gap-1"><Sparkles size={14} className="text-theater-gold"/> 智能创作</span>
             <span>|</span>
             <span>自动排版</span>
             <span>|</span>
             <span>支持多风格</span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-grow p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
          
          {/* Left Panel: Input */}
          <div className="lg:col-span-4 h-full">
            <InputForm 
              options={options} 
              setOptions={setOptions} 
              onGenerate={handleGenerate} 
              isLoading={status === GenerationStatus.LOADING} 
            />
          </div>

          {/* Right Panel: Output */}
          <div className="lg:col-span-8 h-full">
            <ScriptDisplay 
              content={scriptContent} 
              isLoading={status === GenerationStatus.LOADING}
              error={errorMsg}
            />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
