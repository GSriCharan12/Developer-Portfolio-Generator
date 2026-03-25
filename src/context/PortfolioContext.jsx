import React, { createContext, useContext, useEffect, useState } from 'react';

const PortfolioContext = createContext();

const defaultMarkdown = `# Hello, I'm [Your Name] 👋
## Full Stack Developer | UI/UX Enthusiast

Welcome to my portfolio. This is a live preview of how your portfolio will look!

### 🚀 Projects
- **Aura Luxe**: A premium e-commerce experience.
- **EIRIS**: AI-powered companion system.

### 🛠 Skills
- **Frontend**: React, Next.js, Tailwind CSS, Framer Motion
- **Backend**: Node.js, PostgreSQL, MongoDB
- **Tools**: Docker, AWS, Git

### 📬 Contact
- Email: yourname@example.com
- GitHub: github.com/yourusername
- LinkedIn: linkedin.com/in/yourusername
`;

export const PortfolioProvider = ({ children }) => {
  const [content, setContent] = useState(() => {
    return localStorage.getItem('portfolio-content') || defaultMarkdown;
  });

  const [sections, setSections] = useState(() => {
    const saved = localStorage.getItem('portfolio-sections');
    return saved ? JSON.parse(saved) : [
      { id: 'hero', label: 'Hero Section', visible: true },
      { id: 'projects', label: 'Projects', visible: true },
      { id: 'skills', label: 'Skills', visible: true },
      { id: 'contact', label: 'Contact', visible: true },
    ];
  });

  useEffect(() => {
    localStorage.setItem('portfolio-content', content);
  }, [content]);

  useEffect(() => {
    localStorage.setItem('portfolio-sections', JSON.stringify(sections));
  }, [sections]);

  // Dynamically calculate which sections are actually present in the content
  const [activeSections, setActiveSections] = useState([]);

  useEffect(() => {
    const detectSections = () => {
      const lowerContent = content.toLowerCase();
      
      const newActive = sections.map(section => {
        let isPresent = false;
        
        switch(section.id) {
          case 'hero':
            isPresent = content.startsWith('#') || lowerContent.includes('hello') || lowerContent.includes('welcome');
            break;
          case 'projects':
            isPresent = lowerContent.includes('###') && lowerContent.includes('projects');
            break;
          case 'skills':
            isPresent = lowerContent.includes('###') && lowerContent.includes('skills');
            break;
          case 'contact':
            isPresent = lowerContent.includes('###') && lowerContent.includes('contact');
            break;
        }
        
        return { ...section, isPresent };
      });
      
      setActiveSections(newActive);
    };

    detectSections();
  }, [content, sections]);

  const toggleSection = (id) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, visible: !s.visible } : s));
  };

  return (
    <PortfolioContext.Provider value={{ 
      content, 
      setContent, 
      sections: activeSections, // Expose the active versions
      setSections, 
      toggleSection 
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
