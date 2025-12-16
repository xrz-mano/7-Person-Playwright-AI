import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Download, Share2, Printer } from 'lucide-react';

interface ScriptDisplayProps {
  content: string;
  isLoading: boolean;
  error: string | null;
}

const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ content, isLoading, error }) => {
  
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    // In a real app, show a toast notification here
    alert("剧本已复制到剪贴板！");
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = "剧本.md";
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
  };

  if (error) {
    return (
      <div className="h-full flex items-center justify-center bg-theater-900/50 rounded-xl border border-red-900/50 p-8">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h3 className="text-2xl font-bold text-red-400 mb-2">出错了</h3>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-theater-800 rounded-xl border border-theater-700 animate-pulse">
        <div className="w-16 h-16 border-4 border-theater-500 border-t-transparent rounded-full animate-spin mb-6"></div>
        <p className="text-theater-gold font-serif text-xl animate-bounce">AI 编剧正在奋笔疾书...</p>
        <p className="text-gray-500 mt-2 text-sm">正在设计冲突、润色对白、安排走位</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-theater-800 rounded-xl border border-dashed border-theater-700 text-gray-500 p-8">
        <div className="opacity-20 mb-4">
           <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
           </svg>
        </div>
        <p className="text-lg">请在左侧配置您的要求，点击“开始创作剧本”</p>
        <p className="text-sm mt-2 opacity-60">为您的7人团队量身定制精彩大戏</p>
      </div>
    );
  }

  return (
    <div className="bg-[#fffcf5] text-gray-900 rounded-xl shadow-2xl h-full flex flex-col overflow-hidden relative">
      {/* Script Header / Toolbar */}
      <div className="bg-[#f0e6d2] p-4 flex justify-between items-center border-b border-[#d4c5a9]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
          <span className="ml-2 font-serif text-gray-700 italic">剧本预览</span>
        </div>
        <div className="flex gap-2">
           <button onClick={handleCopy} className="p-2 hover:bg-white rounded-full transition-colors text-gray-700" title="复制文本">
             <Copy size={18} />
           </button>
           <button onClick={handleDownload} className="p-2 hover:bg-white rounded-full transition-colors text-gray-700" title="下载 .md 文件">
             <Download size={18} />
           </button>
           <button className="p-2 hover:bg-white rounded-full transition-colors text-gray-700 hidden md:block" title="打印 (Mock)">
             <Printer size={18} />
           </button>
        </div>
      </div>

      {/* Script Content */}
      <div className="flex-grow overflow-y-auto p-8 md:p-12 script-scroll font-serif leading-relaxed">
        <article className="markdown-body max-w-3xl mx-auto">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 className="text-4xl text-center mb-8 font-bold text-black border-b-2 border-black pb-4" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl mt-8 mb-4 font-bold text-gray-800 uppercase tracking-widest border-l-4 border-red-800 pl-4" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl mt-6 mb-2 font-bold text-gray-700" {...props} />,
              p: ({node, ...props}) => <p className="mb-4 text-lg text-gray-800" {...props} />,
              strong: ({node, ...props}) => <strong className="font-bold text-black" {...props} />, // Character names usually
              em: ({node, ...props}) => <em className="text-gray-600 block my-2 pl-4 border-l-2 border-gray-300 italic text-base" {...props} />, // Stage directions usually
              ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-1" {...props} />,
              li: ({node, ...props}) => <li className="text-gray-800" {...props} />
            }}
          >
            {content}
          </ReactMarkdown>
        </article>
        
        {/* End of script mark */}
        <div className="text-center mt-12 mb-4 text-gray-400 text-sm uppercase tracking-widest">
           — 剧终 —
        </div>
      </div>
    </div>
  );
};

export default ScriptDisplay;
