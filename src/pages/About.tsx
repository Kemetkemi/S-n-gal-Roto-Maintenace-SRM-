import { Section, Button } from '../components/UI';
import { motion } from 'motion/react';
import { Shield, Target, Users, Award, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center pt-24 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp')] bg-cover bg-center" />
        
        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              À Propos de SRM
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl mx-auto">
              Le leader sénégalais de la maintenance industrielle de précision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* History & Mission */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">Notre Histoire & Mission</h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Sénégal Roto-Maintenance (SRM) est née d'une volonté simple : offrir aux industries sénégalaises et sous-régionales un service de maintenance de classe mondiale, opéré par des talents locaux.
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Depuis notre création, nous avons investi massivement dans les technologies de pointe et la formation continue pour devenir le partenaire de confiance des secteurs les plus exigeants : Pétrole & Gaz, Mines, et Cimenteries.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <h4 className="text-primary font-bold text-2xl mb-1">100%</h4>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Capital Sénégalais</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <h4 className="text-primary font-bold text-2xl mb-1">ISO</h4>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Standards Qualité</p>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-energie-bjsiw3DyUmjW5dRREtdo6W.webp" 
                alt="SRM Team" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-xl shadow-xl text-white hidden md:block">
              <Award size={40} className="mb-4 text-emerald-400" />
              <p className="text-xl font-bold leading-tight">Excellence technique<br/>sans compromis.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Nos Valeurs Fondamentales</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Ces principes guident chacune de nos interventions et décisions stratégiques.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "Sécurité & Qualité",
              desc: "Zéro compromis sur la sécurité de nos équipes et la qualité de nos réparations."
            },
            {
              icon: Target,
              title: "Précision Technique",
              desc: "L'utilisation des outils de diagnostic les plus pointus pour une fiabilité absolue."
            },
            {
              icon: Users,
              title: "Engagement Local",
              desc: "Développer le savoir-faire industriel sénégalais pour une souveraineté technologique."
            }
          ].map((val, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <val.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{val.title}</h3>
              <p className="text-slate-600 leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Engagement */}
      <Section className="bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto">
          <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Prêt à sécuriser vos opérations ?</h2>
          <p className="text-xl mb-10 text-white/80">Rejoignez les leaders de l'industrie qui font confiance à SRM pour leur maintenance critique.</p>
          <Button variant="secondary" size="lg" href="/contact" className="uppercase tracking-widest text-sm">
            Parler à un expert
          </Button>
        </div>
      </Section>
    </div>
  );
}
