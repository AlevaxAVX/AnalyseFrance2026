import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  PlusCircle, 
  ShieldCheck, 
  TrendingUp, 
  FileText, 
  Users, 
  Moon, 
  Sun, 
  MessageSquare, 
  ThumbsUp, 
  AlertTriangle, 
  ExternalLink,
  ChevronRight,
  Filter,
  BarChart3,
  Clock
} from 'lucide-react';

// --- Composants UI de base ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, variant = "default" }) => {
  const styles = {
    default: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    error: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
    info: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  };
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[variant]}`}>{children}</span>;
};

// --- Application Principale ---

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('flux');
  const [searchQuery, setSearchQuery] = useState("");
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Mock Data pour les analyses
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Dr. Elena Morel",
      authorRole: "Économiste",
      reliability: 98,
      title: "Impact du Plan Hydrogène 2026 sur l'industrie lyonnaise",
      summary: "Analyse prospective des créations d'emplois directs suite aux investissements d'État de début d'année.",
      content: "Le plan hydrogène lancé en janvier 2026 montre déjà des signes de dynamisme...",
      tags: ["Économie", "Industrie", "Énergie"],
      votes: 1240,
      comments: 42,
      timestamp: "Il y a 2 heures",
      verified: true,
      sources: ["Rapport Ministériel 2026", "Data.gouv.fr"]
    },
    {
      id: 2,
      author: "Jean-Baptiste V.",
      authorRole: "Analyste Indépendant",
      reliability: 85,
      title: "Réforme de l'Éducation : Premier bilan des lycées numériques",
      summary: "Une étude sur le terrain concernant l'intégration de l'IA générative dans les programmes de Terminale.",
      content: "Depuis l'implémentation de l'IA tutorale dans 50 lycées pilotes...",
      tags: ["Société", "Éducation", "Technologie"],
      votes: 850,
      comments: 156,
      timestamp: "Il y a 5 heures",
      verified: true,
      sources: ["Enquête rectorat", "Sondage parents d'élèves"]
    }
  ]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen transition-colors duration-300`}>
      <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans antialiased">
        
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <ShieldCheck size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight hidden md:block">
                Analyse<span className="text-indigo-600 dark:text-indigo-400">France</span>2026
              </span>
            </div>

            <div className="flex-1 max-w-md mx-8 hidden lg:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Rechercher une analyse, un document, une preuve..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-full focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={toggleDarkMode}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button 
                onClick={() => setShowPublishModal(true)}
                className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-md active:scale-95"
              >
                <PlusCircle size={18} />
                <span>Publier</span>
              </button>
              <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center overflow-hidden border border-slate-300 dark:border-slate-600">
                <Users size={20} className="text-slate-500" />
              </div>
            </div>
          </div>
        </nav>

        {/* Layout Principal */}
        <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Gauche - Menu */}
          <aside className="lg:col-span-3 space-y-2">
            {[
              { id: 'flux', label: 'Flux Public', icon: TrendingUp },
              { id: 'analyses', label: 'Analyses Profondes', icon: FileText },
              { id: 'documents', label: 'Preuves & Docs', icon: ShieldCheck },
              { id: 'classement', label: 'Indice de Fiabilité', icon: BarChart3 },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-semibold shadow-sm' 
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
            
            <hr className="my-6 border-slate-200 dark:border-slate-800" />
            
            <div className="p-4 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl text-white shadow-xl">
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <ShieldCheck size={18} /> IA Vérificatrice
              </h3>
              <p className="text-xs text-indigo-100 leading-relaxed opacity-90">
                Notre algorithme analyse en temps réel la cohérence des sources citées pour garantir la fiabilité du débat public.
              </p>
              <button className="mt-4 w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-colors">
                En savoir plus
              </button>
            </div>
          </aside>

          {/* Flux Central */}
          <section className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-2xl font-bold">Flux Participatif</h1>
              <button className="flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-500 transition-colors">
                <Filter size={16} /> Filtrer
              </button>
            </div>

            {posts.map((post) => (
              <Card key={post.id} className="group hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-300">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full border border-slate-300 dark:border-slate-700" />
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-sm">{post.author}</span>
                          {post.verified && <ShieldCheck size={14} className="text-blue-500" />}
                        </div>
                        <span className="text-xs text-slate-500">{post.authorRole} • {post.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <Badge variant={post.reliability > 90 ? "success" : "warning"}>
                        {post.reliability}% Fiable
                      </Badge>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                    {post.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-wider font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 py-3 px-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg mb-4">
                    <FileText size={16} className="text-indigo-500" />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Preuves jointes :</span>
                    <div className="flex gap-2">
                      {post.sources.map((source, i) => (
                        <span key={i} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer flex items-center gap-1">
                          {source} <ExternalLink size={10} />
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
                        <ThumbsUp size={18} />
                        <span className="text-sm font-medium">{post.votes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors">
                        <MessageSquare size={18} />
                        <span className="text-sm font-medium">{post.comments}</span>
                      </button>
                    </div>
                    <button className="text-slate-500 hover:text-rose-500 transition-colors">
                      <AlertTriangle size={18} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </section>

          {/* Sidebar Droite - Tendances & Stats */}
          <aside className="lg:col-span-3 space-y-6">
            <Card className="p-4">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-indigo-500" /> Sujets Brûlants
              </h3>
              <div className="space-y-4">
                {[
                  { tag: "Énergie", count: "1.2k", trend: "+12%" },
                  { tag: "Agriculture2026", count: "850", trend: "+5%" },
                  { tag: "IA-Éthique", count: "640", trend: "+24%" },
                  { tag: "Loi-Logement", count: "420", trend: "-2%" },
                ].map((item) => (
                  <div key={item.tag} className="flex items-center justify-between group cursor-pointer">
                    <div>
                      <div className="text-sm font-semibold group-hover:text-indigo-500 transition-colors">#{item.tag}</div>
                      <div className="text-[10px] text-slate-500 uppercase">{item.count} analyses</div>
                    </div>
                    <div className={`text-xs font-bold ${item.trend.startsWith('+') ? 'text-emerald-500' : 'text-slate-400'}`}>
                      {item.trend}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-slate-100/50 dark:bg-slate-900/50">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-sm">
                <Clock size={16} /> Dernières Vérifications
              </h3>
              <div className="space-y-3">
                <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border-l-4 border-emerald-500">
                  <p className="text-[11px] font-medium leading-tight mb-1">Source confirmée : Insee Emploi Q1</p>
                  <span className="text-[9px] text-slate-400 uppercase">Confirmé par l'IA il y a 5 min</span>
                </div>
                <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border-l-4 border-rose-500">
                  <p className="text-[11px] font-medium leading-tight mb-1">Alerte : Chiffres Énergie erronés</p>
                  <span className="text-[9px] text-slate-400 uppercase">Corrigé par l'auteur il y a 1h</span>
                </div>
              </div>
            </Card>

            <footer className="px-4 text-[10px] text-slate-500 space-y-2">
              <div className="flex flex-wrap gap-2">
                <a href="#" className="hover:underline">À propos</a>
                <a href="#" className="hover:underline">Confidentialité</a>
                <a href="#" className="hover:underline">Conditions</a>
                <a href="#" className="hover:underline">Contact</a>
              </div>
              <p>© 2026 AnalyseFrance - Plateforme Citoyenne</p>
            </footer>
          </aside>

        </main>

        {/* Modal de Publication (Simplifié) */}
        {showPublishModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h2 className="text-xl font-bold">Nouvelle Analyse</h2>
                <button onClick={() => setShowPublishModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                  ✕
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Titre de l'analyse</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Ex: Impact social du télétravail hybride..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Contenu (Markdown supporté)</label>
                  <textarea className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg p-2 h-32 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Détaillez votre analyse ici..."></textarea>
                </div>
                <div className="p-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-center cursor-pointer hover:border-indigo-400 transition-colors">
                  <div className="flex flex-col items-center">
                    <PlusCircle className="text-slate-400 mb-2" />
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Ajouter des documents ou preuves (PDF, PNG)</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                <button onClick={() => setShowPublishModal(false)} className="px-4 py-2 text-sm font-medium">Annuler</button>
                <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
                  Publier l'analyse
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
