import { Activity, ShieldCheck, Wrench, BarChart2, Shield, Drill, Cog, Users } from 'lucide-react';
import { Button, Section } from '../components/UI';
import { Link } from 'wouter';
import { motion } from 'motion/react';

const HeroBg = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp";

export function Home() {
  const services = [
    {
      icon: Activity,
      title: 'Maintenance Préventive',
      desc: 'Plans sur mesure, analyse vibratoire ISO 18436, thermographie et alignement laser.',
    },
    {
      icon: Wrench,
      title: 'Maintenance Corrective',
      desc: 'Diagnostic rapide et dépannage sur site 24/7. Réparation et remise à neuf.',
    },
    {
      icon: Cog,
      title: 'Audits Techniques',
      desc: 'Évaluation approfondie, recommandations d\'optimisation et stratégie de maintenance.',
    },
    {
      icon: ShieldCheck,
      title: 'Installation Sécurisée',
      desc: 'Supervision de l\'installation et tests de performance avec formation des opérateurs.',
    }
  ];

  const sectors = [
    {
      title: 'Pétrole & Gaz',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-petrole-gaz-27vCNxQi6Zz3F5M3KCZDjA.webp',
      path: '/expertise/petrole-gaz',
      tags: ['API 610', 'API 670']
    },
    {
      title: 'Mines & Extraction',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-mines-SNavcyLCP32stfZ5HJGWkX.webp',
      path: '/expertise/mines',
      tags: ['ISO 10816', 'ISO 45001']
    },
    {
      title: 'Cimenteries',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-cimenterie-H6Djaojj8NzuXJdscNnKjd.webp',
      path: '/expertise/cimenterie',
      tags: ['ISO 50001', 'Thermique']
    },
  ];

  return (
    <>
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HeroBg})` }}
        />
        <div className="absolute inset-0 bg-slate-900/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 z-10 -bottom-1" />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center relative"
          >
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-logo-gradient-vert_2a1b21c1.png"
              alt="SRM Logo"
              className="h-[160px] w-[160px] mb-8 cursor-pointer hover:scale-105 transition-transform"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />

            <div className="bg-primary/20 backdrop-blur-md border border-primary/50 text-emerald-100 uppercase tracking-widest text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
              Pionnier Sénégalais en Équipements Tournants
            </div>
            
            <div className="relative w-full flex justify-center items-center">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white tracking-tight leading-[1.05] relative z-10">
                L'excellence<br className="hidden md:block"/> Industrielle
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-light mt-6 relative z-10">
              SRM garantit la fiabilité opérationnelle de vos installations critiques grâce à une expertise technique sans compromis.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Button size="lg" href="/contact" className="w-full sm:w-auto uppercase text-xs">
                Demander un Audit
              </Button>
              <Button size="lg" variant="outline" href="/expertise" className="w-full sm:w-auto text-white border-slate-500 hover:bg-slate-800 uppercase text-xs">
                Découvrir Nos Secteurs
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Bar */}
      <div className="bg-primary text-white py-12 relative z-20 -mt-1 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-xl md:text-2xl font-light leading-snug font-display">
            "Fière de construire l'industrie de demain, ensemble."
          </h2>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="text-4xl font-display font-medium">24/7</p>
              <p className="text-primary-light text-xs font-bold uppercase tracking-wider">Intervention</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-display font-medium">95%</p>
              <p className="text-primary-light text-xs font-bold uppercase tracking-wider">Techniciens Locaux</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-display font-medium">1er</p>
              <p className="text-primary-light text-xs font-bold uppercase tracking-wider">Choix RSE</p>
            </div>
          </div>
        </div>
      </div>

      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-3">Notre Savoir-Faire</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
              Une Approche Systématique de la Fiabilité
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Nous allons au-delà de la simple réparation. Chez SRM, nous implémentons des stratégies de maintenance conditionnelle basées sur les normes ISO internationales pour prolonger la durée de vie de vos équipements.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {services.map((svc, idx) => (
                <div key={idx} className="flex flex-col items-start">
                  <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-200 mb-4 text-primary">
                    <svc.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h4 className="text-slate-900 font-semibold mb-2">{svc.title}</h4>
                  <p className="text-sm text-slate-500">{svc.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 shadow-2xl relative">
              {/* Decorative grid pattern */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-[0.03] z-10 pointer-events-none">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-black" />
                ))}
              </div>
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/Alignementdesaxes_81e9bf93.jpg" 
                alt="Alignement Laser de Précision"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 w-full bg-gradient-to-t from-slate-900/90 to-transparent p-8 pt-24 text-white">
                <div className="flex items-center gap-2 mb-2 text-primary-light font-medium text-sm tracking-wide uppercase">
                  <Activity size={18} />
                  <span>Précision Laser</span>
                </div>
                <p className="text-xl font-light">Contrôles et réglages d'alignement avec instruments optiques certifiés.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-slate-50 border-y border-slate-200" id="secteurs">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-3">Domaines Critiques</h3>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
            Votre Industrie.<br/>Nos Compétences.
          </h2>
          <p className="text-slate-600 text-lg">
            Nous adaptons nos protocoles de maintenance aux réglementations et contraintes spécifiques de chaque grand secteur d'activité.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {sectors.map((s, idx) => (
             <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <Link href={s.path}>
                <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden h-full flex flex-col">
                  <div className="aspect-[3/2] overflow-hidden relative">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                    <div className="absolute top-4 left-4 flex gap-2">
                       {s.tags.map(t => (
                         <span key={t} className="bg-white/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded shadow-sm text-slate-700">
                           {t}
                         </span>
                       ))}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-primary transition-colors">{s.title}</h3>
                    <div className="mt-4 flex items-center text-primary text-sm font-semibold tracking-wide uppercase">
                      Explorer <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" href="/expertise">
            Voir tous nos secteurs d'expertise
          </Button>
        </div>
      </Section>
    </>
  );
}
