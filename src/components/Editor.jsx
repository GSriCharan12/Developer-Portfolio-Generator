import React, { useState, useRef, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Eye, Code, Terminal, Upload, FileText } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const Editor = () => {
    const { content, setContent } = usePortfolio();
    const textareaRef = useRef(null);
    const lineNumbersRef = useRef(null);

    const handleTextareaScroll = () => {
        if (lineNumbersRef.current && textareaRef.current) {
            lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
        }
    };

    const lines = content.split('\n');

    const onDrop = (acceptedFiles) => {
        const file = acceptedFiles[0];
        const reader = new FileReader();
        reader.onload = () => {
            setContent(reader.result);
        };
        reader.readAsText(file);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'text/markdown': ['.md'], 'text/plain': ['.txt'] },
        noClick: true,
    });

    return (
        <div 
            {...getRootProps()} 
            className={`relative flex flex-col h-full glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 ${
                isDragActive ? 'border-primary shadow-2xl scale-[1.01]' : ''
            }`}
        >
            {isDragActive && (
                <div className="absolute inset-0 bg-primary/10 backdrop-blur-sm z-50 flex flex-center">
                    <div className="bg-background/80 px-8 py-4 rounded-full border border-primary shadow-2xl flex items-center gap-4 animate-bounce">
                        <Upload size={24} className="text-primary" />
                        <span className="text-xl font-bold">Drop Markdown File Here</span>
                    </div>
                </div>
            )}
            
            <header className="h-14 flex items-center justify-between px-6 border-b border-white/5 bg-background/30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5 px-3 py-1 rounded-full bg-muted/20 border border-white/5 shadow-inner">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 shadow-sm" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 shadow-sm" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80 shadow-sm" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground bg-muted/30 px-2 py-0.5 rounded-md border border-white/5 flex items-center gap-1.5">
                        <FileText size={12} />
                        portfolio.md
                    </span>
                </div>
                <div className="flex items-center gap-1 bg-muted/10 p-1 rounded-lg border border-white/5">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-primary/20 text-primary border border-primary/20 shadow-sm transition-all">
                        <Code size={14} />
                        Editor
                    </button>
                    <button className="flex md:hidden items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground transition-all">
                        <Eye size={14} />
                        Preview
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden group">
                {/* Line Numbers */}
                <div 
                    ref={lineNumbersRef}
                    className="w-12 py-6 text-right font-mono text-xs select-none border-r border-white/5 opacity-40 overflow-hidden bg-background/20"
                >
                    {lines.map((_, i) => (
                        <div key={i} className="h-6 leading-6 px-3">{i + 1}</div>
                    ))}
                </div>

                {/* Textarea */}
                <textarea
                    ref={textareaRef}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onScroll={handleTextareaScroll}
                    spellCheck="false"
                    className="flex-1 px-4 py-6 bg-transparent outline-none resize-none font-mono text-sm leading-6 selection:bg-primary/30 selection:text-white group-focus-within:bg-primary/[0.02] transition-colors caret-primary"
                    placeholder="Write your portfolio in Markdown..."
                />

                {/* Glow Effect Corner */}
                <div className="absolute bottom-4 right-4 h-32 w-32 bg-primary/10 blur-3xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
            </div>

            <footer className="h-10 flex items-center justify-between px-6 border-t border-white/5 bg-background/30 text-[10px] font-medium text-muted-foreground">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        UTF-8
                    </div>
                    <div>Markdown</div>
                    <div>Ln {content.split('\n').length}, Col {content.length}</div>
                </div>
                <div className="flex items-center gap-4 uppercase tracking-widest opacity-60">
                    Auto-save enabled
                </div>
            </footer>
        </div>
    );
};

export default Editor;
