import { Section, Button } from '../components/UI';

const HeroBg = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp";
const TeamImg = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/sector-energie-bjsiw3DyUmjW5dRREtdo6W.webp";

export function About() {
  const values = [
    { title: 'Sécurité & qualité', desc: 'Zéro compromis sur la sécurité de nos équipes et la qualité de nos réparations.' },
    { title: 'Précision technique', desc: "Les outils de diagnostic les plus pointus, pour une fiabilité sans faille." },
    { title: 'Engagement local', desc: 'Développer le savoir-faire industriel sénégalais pour une souveraineté technologique.' },
  ];

  return (
    <div>
      <section className="bg-ink text-paper pt-40 pb-20 md:pt-48 md:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-primary-light text-sm font-medium mb-6">À propos</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">SRM, la maintenance industrielle de précision.</h1>
            <p className="text-lg md:text-xl text-paper/80 max-w-2xl mt-8">
              Le leader sénégalais de la maintenance d'équipements tournants, opéré par des talents locaux.
            </p>
          </div>
          <div className="lg:col-span-4 hidden lg:block">
            <img src={HeroBg} alt="" className="w-full h-56 object-cover opacity-70 border border-steel/60" />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Notre histoire et notre mission</h2>
            <p className="text-steel text-lg leading-relaxed mb-6">
              Sénégal Roto-Maintenance (SRM) est née d'une volonté simple : offrir aux industries sénégalaises et sous-régionales un service de maintenance de classe mondiale, opéré par des talents locaux.
            </p>
            <p className="text-steel text-lg leading-relaxed">
              Nous investissons dans les technologies de pointe et la formation continue pour rester le partenaire de confiance des secteurs les plus exigeants : pétrole et gaz, mines, et cimenteries.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img src={TeamImg} alt="Équipe SRM en intervention" className="w-full aspect-[4/3] object-cover border border-line" />
            <dl className="grid grid-cols-2 border-t border-ink mt-0">
              <div className="py-6 pr-4 border-b border-line">
                <dt className="text-sm text-steel">Capital</dt>
                <dd className="font-display text-4xl font-bold">100 % sénégalais</dd>
              </div>
              <div className="py-6 pl-4 border-b border-l border-line">
                <dt className="text-sm text-steel">Référentiel</dt>
                <dd className="font-display text-4xl font-bold">ISO</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section className="bg-paper-2">
        <div className="grid lg:grid-cols-12 gap-12 mb-14">
          <h2 className="lg:col-span-6 text-4xl md:text-5xl font-bold">Nos valeurs fondamentales</h2>
          <p className="lg:col-span-5 lg:col-start-8 text-steel text-lg self-end">
            Ces principes guident chacune de nos interventions et décisions stratégiques.
          </p>
        </div>
        <ul className="grid md:grid-cols-3 border-t border-ink">
          {values.map((v, i) => (
            <li key={v.title} className={`py-8 md:pr-8 ${i > 0 ? 'md:pl-8 md:border-l border-line' : ''}`}>
              <h3 className="text-2xl font-bold mb-4">{v.title}</h3>
              <p className="text-steel leading-relaxed">{v.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-24 grid lg:grid-cols-12 gap-10 items-end">
          <h2 className="lg:col-span-7 text-4xl md:text-5xl font-bold">Prêt à sécuriser vos opérations ?</h2>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-white/85 text-lg mb-8">Rejoignez les industriels qui confient à SRM leur maintenance critique.</p>
            <Button variant="onDark" size="lg" href="/contact" className="w-full">Parler à un expert</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
