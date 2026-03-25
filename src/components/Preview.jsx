import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { usePortfolio } from '../context/PortfolioContext';
import { motion, AnimatePresence } from 'framer-motion';

const Preview = () => {
    const { content, sections } = usePortfolio();

    const components = {
        code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <div className="relative group my-8 overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-[#1e1e1e]">
                    <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">{match[1]}</span>
                    </div>
                    <SyntaxHighlighter
                        style={vscDarkPlus}
                        language={match[1]}
                        PreTag="div"
                        customStyle={{
                            background: 'transparent',
                            margin: 0,
                            padding: '1.5rem',
                            fontSize: '0.875rem',
                            lineHeight: '1.5',
                        }}
                        {...props}
                    >
                        {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                </div>
            ) : (
                <code className="bg-muted px-1.5 py-0.5 rounded-md text-sm font-mono border border-border" {...props}>
                    {children}
                </code>
            );
        },
        h1: ({ children }) => (
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-extrabold tracking-tighter mb-12 text-gradient"
            >
                {children}
            </motion.h1>
        ),
        h2: ({ children }) => (
            <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold tracking-tight mt-20 mb-10 pb-4 border-b border-border/50 bg-clip-text text-foreground"
            >
                {children}
            </motion.h2>
        ),
        h3: ({ children }) => (
            <h3 className="text-xl font-semibold tracking-tight mt-12 mb-6 text-foreground/90 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-primary rounded-full shadow-lg shadow-primary/20" />
                {children}
            </h3>
        ),
        p: ({ children }) => (
            <p className="text-lg leading-relaxed mb-8 text-foreground/70 max-w-3xl selection:bg-primary/20">{children}</p>
        ),
        ul: ({ children }) => (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 list-none">{children}</ul>
        ),
        li: ({ children }) => (
            <motion.li 
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl glass-card border border-white/10 group transition-all duration-300 hover:border-primary/50 cursor-pointer flex flex-col gap-2 bg-background/20"
            >
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-primary" />
                   <div className="font-medium text-foreground group-hover:text-primary transition-colors flex-1">{children}</div>
                </div>
            </motion.li>
        ),
        blockquote: ({ children }) => (
            <blockquote className="my-10 p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent border-l-8 border-primary italic text-xl text-foreground font-serif shadow-2xl">
                {children}
            </blockquote>
        )
    };

    return (
        <div className="relative h-full flex flex-col group overflow-hidden bg-background/30 glassmorphism-bg rounded-2xl border border-white/10">
            {/* Background Animations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="absolute -top-[20%] -left-[20%] w-[60%] h-[60%] bg-primary/20 blur-[120px] rounded-full sm:opacity-50"
                />
                <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full sm:opacity-50"
                />
            </div>

            <div className="flex-1 overflow-y-auto px-10 py-16 scroll-smooth custom-scrollbar">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={content}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="max-w-4xl mx-auto prose-premium"
                    >
                        <ReactMarkdown 
                            remarkPlugins={[remarkGfm]}
                            components={components}
                        >
                            {content}
                        </ReactMarkdown>
                    </motion.div>
                </AnimatePresence>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-primary/50 to-transparent animate-bounce opacity-40 pointer-events-none" />
        </div>
    );
};

export default Preview;
