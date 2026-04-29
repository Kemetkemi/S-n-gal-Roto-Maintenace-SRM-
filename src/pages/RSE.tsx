import { Section, Button } from '../components/UI';
import { motion } from 'motion/react';
import { Users, TrendingUp, Award, Globe, Leaf, Target, ShieldCheck, GraduationCap, Lightbulb, CheckCircle2 } from 'lucide-react';

export function RSE() {
  const engagementPillars = [
    {
      icon: Target,
      title: "Éthique & Gouvernance",
      desc: "Transparence totale dans nos processus de décision et adhésion stricte aux normes anti-corruption internationales."
    },
    {
      icon: Leaf,
      title: "Environnement",
      desc: "Optimisation de l'efficacité énergétique des machines de nos clients pour réduire leur empreinte carbone."
    },
    {
      icon: Users,
      title: "Impact Local",
      desc: "Priorité absolue au recrutement local et au développement des communautés où nous opérons."
    },
    {
      icon: TrendingUp,
      title: "Croissance Durable",
      desc: "Modèle économique basé sur la réinvestissement des bénéfices dans la formation et l'innovation."
    }
  ];

  const certifications = [
    { name: "SNHP (Contenu Local)", level: "Certifié A+", year: "2024" },
    { name: "ISO 9001:2015", level: "Qualité", status: "En cours" },
    { name: "ISO 45001", level: "Sécurité", status: "Prévu 2025" },
    { name: "ISO 14001", level: "Environnement", status: "Prévu 2025" }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center pt-24 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp')] bg-cover bg-center mix-blend-overlay" />
        
        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-emerald-400 font-bold tracking-widest uppercase mb-6 block text-sm">
              Souveraineté Industrielle du Sénégal
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Investir dans Nos Talents<br />
              <span className="text-slate-300">Transformer l'Industrie</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light mb-12 max-w-3xl mx-auto">
              SRM est le premier acteur 100% sénégalais de maintenance d'équipements rotatifs. Nous prouvons que le <em className="italic text-white">Local Content</em> est une force.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <Section className="bg-emerald-900 text-white !py-12 border-y border-emerald-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-emerald-800">
          <div className="text-center px-4">
             <div className="text-5xl font-mono font-light mb-2 text-emerald-400">850<span className="text-3xl">+</span></div>
             <div className="text-sm tracking-wide uppercase text-emerald-200">Emplois Directs (5 ans)</div>
          </div>
          <div className="text-center px-4">
             <div className="text-5xl font-mono font-light mb-2 text-emerald-400">3x</div>
             <div className="text-sm tracking-wide uppercase text-emerald-200">Rémunération vs Local</div>
          </div>
          <div className="text-center px-4">
             <div className="text-5xl font-mono font-light mb-2 text-emerald-400">95%</div>
             <div className="text-sm tracking-wide uppercase text-emerald-200">Techniciens Sénégalais</div>
          </div>
          <div className="text-center px-4">
             <div className="text-5xl font-mono font-light mb-2 text-emerald-400">8</div>
             <div className="text-sm tracking-wide uppercase text-emerald-200">ODD Adressés</div>
          </div>
        </div>
      </Section>

      {/* 1. Notre démarche RSE */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 underline decoration-emerald-500 decoration-4 underline-offset-8">
              Notre Démarche RSE
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Pour SRM, la Responsabilité Sociétale n'est pas une option, c'est notre ADN. En tant qu'entreprise sénégalaise opérant dans des secteurs stratégiques comme les hydrocarbures et les mines, nous avons la responsabilité historique de bâtir un modèle industriel juste, performant et pérenne.
            </p>
            <div className="space-y-6">
              {engagementPillars.map((pillar, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <pillar.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{pillar.title}</h3>
                    <p className="text-slate-500 text-sm">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp" 
                alt="SRM Engagement" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-emerald-900/10" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 max-w-[240px]">
              <CheckCircle2 className="text-emerald-500 mb-3" size={28} />
              <p className="text-slate-900 font-bold leading-tight">Engagement 100% Contenu Local certifié par le SNHP.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Labels & Certifications */}
      <Section className="bg-slate-50 border-y border-slate-200">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Labels & Certifications</h2>
          <p className="text-slate-600 max-w-2xl mx-auto italic font-light">
            L'excellence technique passe par la reconnaissance internationale de nos processus. Nous nous imposons les standards les plus élevés du marché.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <ShieldCheck className="text-primary mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-display font-bold text-slate-900 text-lg mb-1">{cert.name}</h3>
              <p className="text-slate-500 text-sm mb-3 underline decoration-primary/20">{cert.level}</p>
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${cert.year ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                {cert.year || cert.status}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Notre politique RH */}
      <Section className="bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <GraduationCap className="text-primary" size={40} />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
              Notre Politique RH : L'Humain comme Moteur
            </h2>
          </div>
          
          <div className="space-y-8 border-l-2 border-slate-200 ml-4 pl-8 relative">
            <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-2" />
            <div className="pb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                <span className="text-primary font-mono bg-primary/10 px-2 py-1 rounded text-sm">Formation Alpha</span>
                Expertise & Certification
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Nous investissons massivement dans la formation certifiante (ISO 18436). Notre programme inclut des binômes experts internationaux / talents locaux pour un transfert de compétences réel et immédiat.
              </p>
            </div>

            <div className="absolute w-4 h-4 rounded-full bg-emerald-500 -left-[9px] top-[140px]" />
            <div className="pb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                <span className="text-emerald-600 font-mono bg-emerald-100 px-2 py-1 rounded text-sm">Actionnariat</span>
                Co-Propriété & Fidélisation
              </h3>
              <p className="text-slate-600 leading-relaxed">
                SRM propose un modèle de partage unique au Sénégal : l'ouverture du capital aux ingénieurs et techniciens seniors. Nous croyons que ceux qui créent la valeur doivent posséder l'outil de production.
              </p>
            </div>
            
            <div className="absolute w-4 h-4 rounded-full bg-slate-400 -left-[9px] top-[260px]" />
            <div className="pb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                <span className="text-slate-600 font-mono bg-slate-200 px-2 py-1 rounded text-sm">Bien-être</span>
                Sécurité & Social
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Couverture santé à 80% pour les familles, primes de performance transparentes et politiques de sécurité (Zéro Accident) non-négociables sur tous nos chantiers.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Innover pour l'industrie sénégalaise */}
      <Section className="bg-slate-900 text-white relative">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Lightbulb className="text-emerald-400 mb-6" size={48} />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Innover pour l'Industrie Sénégalaise
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              L'innovation chez SRM n'est pas technologique, elle est souveraine. Nous développons des solutions de maintenance prédictive localisées, adaptées au climat et aux contraintes d'exploitation ouest-africaines.
            </p>
            <ul className="space-y-4">
              {[
                "Intelligence Artificielle appliquée aux vibrations en zone tropicale",
                "Hub régional de maintenance lourde basé à Dakar",
                "Digitalisation des rapports d'intervention en temps réel",
                "Optimisation du cycle de vie des turbines et pompes critiques"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-emerald-200">
                  <CheckCircle2 size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-12 rounded-2xl">
            <h3 className="text-2xl font-display font-bold mb-6 italic">"Faire du Sénégal le hub d'excellence de la maintenance rotative en Afrique."</h3>
            <p className="text-slate-400 font-light mb-8">
              Notre vision est de réduire la dépendance technologique de nos industries en créant un savoir-faire local exportable dans toute la sous-région.
            </p>
            <Button variant="secondary" href="/contact">Rejoindre l'aventure SRM</Button>
          </div>
        </div>
      </Section>

      {/* Sustainability Footer Section (Modified) */}
      <Section className="bg-emerald-950">
        <div className="text-center max-w-3xl mx-auto">
          <Globe className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Développement Durable & Code Pétrolier
          </h2>
          <p className="text-lg text-emerald-100/70 mb-10 leading-relaxed font-light">
            Bénéficiaire naturel du Code Pétrolier de 2019, SRM promeut un "Local Content" authentique, où 60% minimum de nos revenus restent dans l'économie nationale.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <div className="bg-white/10 text-white px-6 py-3 rounded-full text-sm font-semibold flex items-center gap-2 border border-white/20">
              <Award size={18} className="text-yellow-400" />
              100% Conforme au Droit Local
            </div>
            <div className="bg-white/10 text-white px-6 py-3 rounded-full text-sm font-semibold flex items-center gap-2 border border-white/20">
              <TrendingUp size={18} className="text-emerald-400" />
              Réduction de coûts de 30% pour les Opérateurs
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
