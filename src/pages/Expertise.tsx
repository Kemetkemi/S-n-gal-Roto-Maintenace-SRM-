import { useParams, Link } from 'wouter';
import { Section, Button } from '../components/UI';
import { motion } from 'motion/react';
import React from 'react';
import { Settings, Shield, Target, Zap, Wrench, CheckCircle, ChevronRight } from 'lucide-react';

const Breadcrumbs = ({ paths }: { paths: { name: string; href?: string }[] }) => (
  <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
    {paths.map((p, idx) => (
      <React.Fragment key={idx}>
        {p.href ? (
          <Link href={p.href}>
            <span className="text-white/60 hover:text-white cursor-pointer transition-colors">{p.name}</span>
          </Link>
        ) : (
          <span className="text-white">{p.name}</span>
        )}
        {idx < paths.length - 1 && <ChevronRight size={10} className="text-white/40 flex-shrink-0" />}
      </React.Fragment>
    ))}
  </nav>
);

const DarkBreadcrumbs = ({ paths }: { paths: { name: string; href?: string }[] }) => (
  <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-6">
    {paths.map((p, idx) => (
      <React.Fragment key={idx}>
        {p.href ? (
          <Link href={p.href}>
            <span className="text-slate-500 hover:text-primary cursor-pointer transition-colors">{p.name}</span>
          </Link>
        ) : (
          <span className="text-slate-900">{p.name}</span>
        )}
        {idx < paths.length - 1 && <ChevronRight size={10} className="text-slate-300" />}
      </React.Fragment>
    ))}
  </nav>
);

const sectorData = {
  'petrole-gaz': {
    title: 'Pétrole et Gaz',
    subtitle: 'Fiabilité absolue dans un environnement critique.',
    bg: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-petrole-gaz-27vCNxQi6Zz3F5M3KCZDjA.webp',
    standards: ['API 610', 'API 670', 'ISO 20816'],
    content: "L'industrie pétrolière et gazière exige une disponibilité maximale et une sécurité sans compromis. Nos techniciens certifiés interviennent sur vos compresseurs centrifuges, pompes et turbines à gaz, en respectant les normes API les plus strictes."
  },
  'mines': {
    title: 'Mines et Extraction',
    subtitle: 'Maintenance robuste pour conditions extrêmes.',
    bg: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-mines-SNavcyLCP32stfZ5HJGWkX.webp',
    standards: ['ISO 10816', 'NFPA 70', 'ISO 45001'],
    content: "Concasseurs primaires, broyeurs à boulets, et ventilateurs géants... Dans l'environnement minier, les arrêts non programmés se chiffrent en millions. Nous mettons en œuvre des stratégies d'équilibrage et d'alignement pour prolonger la durée de vie de vos équipements lourds."
  },
  'cimenterie': {
    title: 'Cimenteries',
    subtitle: 'Tolérance zéro pour les temps d\'arrêt.',
    bg: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-cimenterie-H6Djaojj8NzuXJdscNnKjd.webp',
    standards: ['ISO 20816', 'ISO 50001', 'Thermique'],
    content: "Fours rotatifs et immenses ventilateurs de tirage nécessitent des interventions de haute précision. Nos équipes maîtrisent l'analyse thermographique et vibratoire pour garantir des campagnes de production continues."
  },
  'agroalimentaire': {
    title: 'Agroalimentaire',
    subtitle: 'Précision et hygiène de niveau alimentaire.',
    bg: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-agroalimentaire-igMcwCFqo7bHRmWhm9dTxx.webp',
    standards: ['HACCP', 'ISO 22000', 'Hygiène'],
    content: "Dans un secteur soumis à des contrôles sanitaires stricts, la maintenance de vos pompes et convoyeurs doit être irréprochable. Nous utilisons des lubrifiants alimentaires et des protocoles non-contaminants."
  },
  'energie': {
    title: 'Production d\'Énergie',
    subtitle: 'Sécuriser le flux d\'énergie national.',
    bg: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-energie-bjsiw3DyUmjW5dRREtdo6W.webp',
    standards: ['IEC 60034', 'IEEE 841', 'Haute Tension'],
    content: "Générateurs, turbines à vapeur, et pompes d'alimentation : les centrales électriques demandent une fiabilité de 99.9%. Nous assurons le diagnostic vibratoire et le recalibrage de vos groupes turbo-alternateurs."
  },
  'infrastructure': {
    title: 'Infrastructures Lourdes',
    subtitle: 'La maintenance à grande échelle.',
    bg: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-infrastructure-WoheXg8y5pwHgDm6FD5PQM.webp',
    standards: ['Travaux Publics', 'Mobilité', 'Gros Œuvre'],
    content: "Nous déployons nos équipes directement sur vos chantiers ou sites critiques pour maintenir vos compresseurs géants et moteurs industriels avec une réactivité sans faille."
  }
};

export function SectorTemplate({ sectorId }: { sectorId?: string }) {
  const params = useParams<{ id?: string }>();
  const id = sectorId || params?.id;
  
  if (!id) {
    // List all sectors
    return (
      <div className="pt-24 pb-12">
        <Section>
          <div className="text-center mb-16">
            <div className="flex justify-center">
              <DarkBreadcrumbs paths={[
                { name: 'Accueil', href: '/' },
                { name: 'Expertise' }
              ]} />
            </div>
            <h1 className="text-5xl font-display font-bold text-slate-900 mb-6">Expertises Sectorielles</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Découvrez comment SRM répond aux spécificités techniques et réglementaires de chaque grande industrie sénégalaise.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(sectorData).map(([key, data]) => (
              <a href={`/expertise/${key}`} key={key} className="group block relative overflow-hidden bg-slate-900 rounded-xl aspect-[16/9]">
                <img src={data.bg} alt={data.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{data.title}</h3>
                  <p className="text-slate-300 line-clamp-2">{data.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </Section>
      </div>
    );
  }

  const data = sectorData[id as keyof typeof sectorData];

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-4">
        <h1 className="text-2xl">Secteur introuvable</h1>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center pt-20 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${data.bg})` }}
        />
        <div className="absolute inset-0 bg-slate-900/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 z-10 -bottom-1" />

        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex justify-center">
              <Breadcrumbs paths={[
                { name: 'Accueil', href: '/' },
                { name: 'Expertise', href: '/expertise' },
                { name: data.title }
              ]} />
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              {data.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light mb-8 max-w-3xl mx-auto">
              {data.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <Section className="!pt-12">
        <div className="grid md:grid-cols-3 gap-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Notre Expertise Spécifique</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-12">
              {data.content}
            </p>
            
            <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-xl mb-12">
              <h3 className="text-xl font-bold flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <Target className="text-primary" /> 
                Avantages SRM
              </h3>
              <ul className="space-y-4">
                {['Interventions certifiées garantissant le maintien de garantie', 
                  'Ateliers mobiles pour dépannages d\'urgence sur site',
                  'Équipes spécialisées avec EPI spécifiques au secteur',
                  'Protocoles d\'analyse d\'huile et de suivi thermo-vibratoire strict'].map((item, idx) => (
                  <li key={idx} className="flex gap-4 items-start text-slate-700">
                    <CheckCircle className="text-emerald-500 w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
          
          <div>
            <div className="bg-slate-900 text-white p-8 rounded-xl sticky top-24 shadow-2xl">
              <h3 className="text-xl font-display font-bold mb-6 border-b border-slate-700 pb-4">
                Normes & Certifications
              </h3>
              <div className="flex flex-col gap-4 mb-8">
                {data.standards.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-slate-800 rounded-sm p-3">
                    <Shield size={18} className="text-primary-light" />
                    <span className="font-mono text-sm tracking-wide text-slate-200">{s}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400 mb-8">
                Nos procédures qualité assurent une stricte conformité lors de chaque intervention sur vos machines tournantes.
              </p>
              
              <Button href="/contact" className="w-full text-center uppercase tracking-wide text-xs">
                Solliciter une équipe
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
