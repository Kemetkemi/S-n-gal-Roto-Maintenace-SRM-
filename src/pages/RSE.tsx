import { Button } from '../components/UI';

const HeroBg = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp";

export function RSE() {
  const pillars = [
    { title: 'Éthique & gouvernance', desc: "Transparence totale dans nos processus de décision et adhésion stricte aux normes anti-corruption internationales." },
    { title: 'Environnement', desc: "Optimisation de l'efficacité énergétique des machines de nos clients pour réduire leur empreinte carbone." },
    { title: 'Impact local', desc: 'Priorité absolue au recrutement local et au développement des communautés où nous opérons.' },
    { title: 'Croissance durable', desc: "Modèle économique fondé sur le réinvestissement des bénéfices dans la formation et l'innovation." },
  ];

  const certifications = [
    { name: 'SNHP (contenu local)', level: 'Certifié A+', status: '2024' },
    { name: 'ISO 9001:2015', level: 'Qualité', status: 'En cours' },
    { name: 'ISO 45001', level: 'Sécurité', status: 'Prévu 2025' },
    { name: 'ISO 14001', level: 'Environnement', status: 'Prévu 2025' },
  ];

  const stats = [
    { value: '850+', label: 'Emplois directs (5 ans)' },
    { value: '3x', label: 'Rémunération vs local' },
    { value: '95 %', label: 'Techniciens sénégalais' },
    { value: '8', label: 'ODD adressés' },
  ];

  const hr = [
    { tag: 'Formation', title: 'Expertise et certification', desc: "Nous investissons dans la formation certifiante (ISO 18436). Notre programme associe des binômes experts internationaux et talents locaux pour un transfert de compétences réel et immédiat." },
    { tag: 'Actionnariat', title: 'Co-propriété et fidélisation', desc: "SRM propose un modèle de partage unique au Sénégal : l'ouverture du capital aux ingénieurs et techniciens seniors. Ceux qui créent la valeur doivent posséder l'outil de production." },
    { tag: 'Bien-être', title: 'Sécurité et social', desc: "Couverture santé à 80 % pour les familles, primes de performance transparentes et politique de sécurité (zéro accident) non négociable sur tous nos chantiers." },
  ];

  const innovation = [
    "Intelligence artificielle appliquée aux vibrations en zone tropicale",
    "Hub régional de maintenance lourde basé à Dakar",
    "Digitalisation des rapports d'intervention en temps réel",
    "Optimisation du cycle de vie des turbines et pompes critiques",
  ];

  return (
    <div>
      <section className="bg-ink text-paper pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-primary-light text-sm font-medium mb-6">Souveraineté industrielle du Sénégal</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Investir dans nos talents, transformer l'industrie.
            </h1>
            <p className="text-lg md:text-xl text-paper/80 max-w-2xl mt-8">
              SRM est le premier acteur 100 % sénégalais de maintenance d'équipements rotatifs. Nous prouvons que le <em>local content</em> est une force.
            </p>
          </div>
          <div className="lg:col-span-4 hidden lg:block">
            <img src={HeroBg} alt="" className="w-full h-64 object-cover opacity-70 border border-steel/60" />
          </div>
        </div>
      </section>

      <div className="border-b border-line">
        <dl className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-10 pr-6 ${i > 0 ? 'md:border-l md:pl-6 border-line' : ''} ${i % 2 === 1 ? 'border-l pl-6' : ''} ${i >= 2 ? 'border-t md:border-t-0' : ''}`}>
              <dt className="text-sm text-steel order-2">{s.label}</dt>
              <dd className="font-display text-5xl font-bold text-primary mb-2">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Notre démarche RSE</h2>
          <p className="text-steel text-lg leading-relaxed">
            Pour SRM, la responsabilité sociétale n'est pas une option, c'est notre ADN. Entreprise sénégalaise opérant dans des secteurs stratégiques comme les hydrocarbures et les mines, nous avons la responsabilité de bâtir un modèle industriel juste, performant et durable.
          </p>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7 border-t border-ink">
          {pillars.map((p) => (
            <li key={p.title} className="py-6 border-b border-line">
              <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
              <p className="text-steel">{p.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper-2">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12 mb-14">
            <h2 className="lg:col-span-6 text-4xl md:text-5xl font-bold">Labels et certifications</h2>
            <p className="lg:col-span-5 lg:col-start-8 text-steel text-lg self-end">
              L'excellence technique passe par la reconnaissance internationale de nos processus, aux standards les plus exigeants du marché.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-ink">
            {certifications.map((c, i) => (
              <li key={c.name} className={`py-8 pr-6 border-b border-line ${i > 0 ? 'lg:border-l lg:pl-6' : ''}`}>
                <h3 className="font-display font-bold text-xl mb-1">{c.name}</h3>
                <p className="text-steel text-sm mb-4">{c.level}</p>
                <p className="text-sm font-semibold">{c.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 max-w-3xl">Politique RH : l'humain comme moteur</h2>
        <ol className="grid md:grid-cols-3 gap-12">
          {hr.map((h) => (
            <li key={h.title} className="border-t-4 border-primary pt-6">
              <p className="text-sm font-semibold text-primary mb-3">{h.tag}</p>
              <h3 className="text-2xl font-bold mb-4">{h.title}</h3>
              <p className="text-steel leading-relaxed">{h.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Innover pour l'industrie sénégalaise</h2>
            <p className="text-paper/80 text-lg leading-relaxed mb-10">
              L'innovation chez SRM est avant tout souveraine. Nous développons des solutions de maintenance prédictive adaptées au climat et aux contraintes d'exploitation ouest-africaines.
            </p>
            <ul className="border-t border-steel/50">
              {innovation.map((item) => (
                <li key={item} className="py-4 border-b border-steel/50 text-paper/90">{item}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 self-end border border-steel/60 p-10">
            <blockquote className="font-display text-2xl font-semibold leading-snug mb-6">
              Faire du Sénégal le hub d'excellence de la maintenance rotative en Afrique.
            </blockquote>
            <p className="text-paper/70 mb-8">
              Réduire la dépendance technologique de nos industries en créant un savoir-faire local, exportable dans toute la sous-région.
            </p>
            <Button variant="onDark" href="/contact">Rejoindre l'aventure SRM</Button>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 md:py-24 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Développement durable et code pétrolier</h2>
            <p className="text-white/85 text-lg leading-relaxed">
              Bénéficiaire naturel du Code pétrolier de 2019, SRM promeut un « local content » authentique, où 60 % minimum de nos revenus restent dans l'économie nationale.
            </p>
          </div>
          <ul className="lg:col-span-4 lg:col-start-9 space-y-3 text-sm font-semibold">
            <li className="border border-white/60 px-4 py-3">100 % conforme au droit local</li>
            <li className="border border-white/60 px-4 py-3">Réduction de coûts de 30 % pour les opérateurs</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
