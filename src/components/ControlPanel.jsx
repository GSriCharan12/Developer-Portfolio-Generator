import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Settings, Eye, EyeOff, GripVertical, CheckCircle2, Circle } from 'lucide-react';
import { motion, Reorder } from 'framer-motion';

const ControlPanel = () => {
    const { sections, setSections, toggleSection } = usePortfolio();

    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed bottom-10 right-10 z-[100] group"
        >
            <div className="relative flex flex-col items-end gap-3 translate-x-32 group-hover:translate-x-0 transition-transform duration-500 ease-out">
                <Reorder.Group 
                    axis="y" 
                    values={sections} 
                    onReorder={setSections}
                    className="flex flex-col gap-2 p-3 glass-card rounded-2xl border border-white/10 shadow-2xl min-w-[200px]"
                >
                    {sections.map((section) => (
                        <Reorder.Item 
                            key={section.id} 
                            value={section}
                            className={`flex items-center justify-between p-2 rounded-lg cursor-grab active:cursor-grabbing transition-all ${
                                section.visible ? 'bg-primary/10 border-primary/20' : 'bg-muted/10 border-transparent opacity-50'
                            }`}
                        >
                            <div className="flex items-center gap-2">
                                <GripVertical size={14} className="text-muted-foreground" />
                                <span className="text-[10px] uppercase font-bold tracking-widest">{section.label}</span>
                            </div>
                            <button 
                                onClick={() => toggleSection(section.id)}
                                title={section.isPresent ? "Section found in editor" : "Section missing from editor"}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                    section.isPresent ? 'text-green-500 bg-green-500/10' : 'text-muted-foreground'
                                }`}
                            >
                                {section.isPresent ? <CheckCircle2 size={14} strokeWidth={3} /> : <Circle size={14} />}
                            </button>
                        </Reorder.Item>
                    ))}
                </Reorder.Group>

                <div className="bg-primary p-4 rounded-full shadow-2xl neon-glow cursor-pointer hover:rotate-90 transition-transform flex items-center justify-center">
                   <Settings size={28} className="text-primary-foreground" />
                </div>
            </div>
        </motion.div>
    );
};

export default ControlPanel;
