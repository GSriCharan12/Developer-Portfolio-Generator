import React from 'react';
import { Download, Palette, Shield, Sparkles, Layout } from 'lucide-react';
import { useTheme, themes } from '../context/ThemeContext';
import { usePortfolio } from '../context/PortfolioContext';

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const { content } = usePortfolio();

  const handleDownload = () => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Professional Portfolio</title>
    <!-- Tailwind CSS with Typography plugin for beautiful rendering -->
    <script src="https://cdn.tailwindcss.com?plugins=typography"></script>
    <!-- Marked.js for markdown-to-html conversion in the browser -->
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; background-color: #0b0f19; color: #f8fafc; margin: 0; padding: 0; }
        h1, h2, h3, h4 { font-family: 'Outfit', sans-serif; }
        .portfolio-container { 
            max-width: 900px; 
            margin: 5rem auto; 
            padding: 4rem; 
            background: rgba(17, 24, 39, 0.8); 
            border-radius: 3rem; 
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(10px);
        }
        .prose h1 { 
            color: #818cf8; 
            border-bottom: 2px solid rgba(129, 140, 248, 0.2); 
            padding-bottom: 1rem; 
            font-size: 3.5rem;
            margin-bottom: 2rem;
        }
        .prose h2 { color: #f8fafc; margin-top: 3.5rem; font-size: 2.25rem; border-left: 4px solid #818cf8; padding-left: 1rem; }
        .prose strong { color: #818cf8; font-weight: 800; }
        .prose a { color: #818cf8; text-decoration: none; border-bottom: 1.5px solid rgba(129, 140, 248, 0.3); transition: all 0.3s; }
        .prose a:hover { border-bottom-color: #818cf8; background: rgba(129, 140, 248, 0.1); }
        .prose ul li::marker { color: #818cf8; }
        .prose code { background: rgba(129, 140, 248, 0.1); color: #818cf8; padding: 0.2rem 0.4rem; border-radius: 0.4rem; font-weight: 600; }
    </style>
</head>
<body class="p-6 md:p-12 min-h-screen">
    <div class="portfolio-container reveal">
        <div id="content" class="prose prose-invert prose-indigo max-w-none">
            <!-- Content will be rendered here -->
            <p style="text-align:center; opacity:0.5;">Accessing your master repository...</p>
        </div>
    </div>
    <script>
        // Content injection from the Zenith Engine
        const rawMarkdown = \`${content.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`;
        document.getElementById('content').innerHTML = marked.parse(rawMarkdown);
    </script>
</body>
</html>
    `;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <nav className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center neon-glow">
          <Sparkles size={18} className="text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          Zenith<span className="text-primary">Portfolio</span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-muted/30 p-1 rounded-full border border-white/5">
          {Object.entries(themes).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setTheme(value)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                theme === value 
                  ? 'bg-primary text-primary-foreground shadow-lg' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
            </button>
          ))}
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all active:scale-95 shadow-lg neon-glow"
        >
          <Download size={18} />
          <span>Export HTML</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
