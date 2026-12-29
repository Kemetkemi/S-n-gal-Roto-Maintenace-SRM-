import { Button, Section } from '../components/UI';
import { Link } from 'wouter';

const HeroBg = "https://d2xsxph8kpxj0f.cloudfront.net/310519663513345503/gJyJkNWnUrQxtc36x5sr5h/srm-hero-industrial-henSAicEVe6jPBmHQF3vfd.webp";

// Signature : une courbe de vibration. Le trait gris est l'état de référence,
// le cuivre marque le pic au-delà du seuil d'alerte.
function VibrationTrace() {
  const points = [
    [0, 60], [20, 52], [40, 66], [60, 40], [80, 58], [100, 30], [120, 62],
    [140, 48], [160, 70], [180, 44], [200, 56], [220, 12], [240, 58], [260, 50],
    [280, 66], [300, 46], [320, 60], [340, 54], [360, 64], [380, 50], [400, 58],
  ];
  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  return (
    <svg viewBox="0 0 400 80" className="w-full h-auto" role="img"
      aria-label="Courbe de vibration avec un pic au-delà du seuil d'alerte">
      <line x1="0" y1="20" x2="400" y2="20" stroke="#c8691f" strokeWidth="1" strokeDasharray="4 4" />
      <text x="0" y="14" fill="#c8691f" fontSize="10" fontFamily="IBM Plex Sans, sans-serif">seuil d'alerte</text>
      <path d={path} fill="none" stroke="#f3f0e8" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="220" cy="12" r="4" fill="#c8691f" />
    </svg>
  );
}

export function Home() {
  const services = [
    { n: '01', title: 'Maintenance préventive', desc: 'Plans sur mesure, analyse vibratoire ISO 18436, thermographie et alignement laser.' },
    { n: '02', title: 'Maintenance corrective', desc: 'Diagnostic rapide et dépannage sur site 24/7. Réparation et remise à neuf.' },
    { n: '03', title: 'Audits techniques', desc: "Évaluation approfondie, recommandations d'optimisation et stratégie de maintenance." },
    { n: '04', title: 'Installation sécurisée', desc: "Supervision de l'installation et tests de performance avec formation des opérateurs." },
  ];

  const sectors = [
    { title: 'Pétrole & gaz', path: '/expertise/petrole-gaz', tags: ['API 610', 'API 670'] },
    { title: 'Mines & extraction', path: '/expertise/mines', tags: ['ISO 10816', 'ISO 45001'] },
    { title: 'Cimenteries', path: '/expertise/cimenterie', tags: ['ISO 50001', 'Thermique'] },
  ];

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-40 pb-20 md:pt-48 md:pb-28 grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-primary-light text-sm font-medium mb-8">
              Pionnier sénégalais en équipements tournants
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              L'excellence industrielle, au tour de service.
            </h1>
            <p className="text-lg md:text-xl text-paper/80 max-w-xl mt-8">
              SRM garantit la fiabilité opérationnelle de vos installations critiques grâce à une expertise technique sans compromis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Button size="lg" href="/contact">Demander un audit</Button>
              <Button size="lg" variant="onDark" href="/expertise" className="bg-transparent text-paper border border-paper hover:bg-paper hover:text-ink">
                Nos secteurs
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative bg-steel/30 border border-steel/60">
              <img src={HeroBg} alt="" className="w-full h-72 object-cover opacity-70" />
              <div className="p-6 border-t border-steel/60 bg-ink">
                <p className="text-xs text-paper/60 mb-3">Signal de vibration, point de contrôle</p>
                <VibrationTrace />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 grid md:grid-cols-4 gap-8">
          <p className="md:col-span-1 font-display text-xl font-semibold leading-snug">
            Fiers de construire l'industrie de demain, ensemble.
          </p>
          <dl className="md:col-span-3 grid grid-cols-3 gap-8">
            <div className="border-l-2 border-primary pl-4">
              <dt className="text-sm text-steel">Intervention</dt>
              <dd className="font-display text-4xl font-bold">24/7</dd>
            </div>
            <div className="border-l-2 border-primary pl-4">
              <dt className="text-sm text-steel">Techniciens locaux</dt>
              <dd className="font-display text-4xl font-bold">95 %</dd>
            </div>
            <div className="border-l-2 border-primary pl-4">
              <dt className="text-sm text-steel">Choix RSE</dt>
              <dd className="font-display text-4xl font-bold">1er</dd>
            </div>
          </dl>
        </div>
      </div>

      <Section>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl font-bold">Une approche systématique de la fiabilité</h2>
            <p className="text-steel text-lg mt-6 leading-relaxed">
              Au-delà de la réparation, SRM met en place des stratégies de maintenance conditionnelle fondées sur les normes ISO, pour prolonger la durée de vie de vos équipements.
            </p>
          </div>
          <ul className="lg:col-span-8 border-t border-ink">
            {services.map((svc) => (
              <li key={svc.n} className="grid md:grid-cols-12 gap-4 py-7 border-b border-line">
                <span className="md:col-span-1 font-display text-sm text-steel pt-1">{svc.n}</span>
                <h3 className="md:col-span-4 text-xl font-semibold">{svc.title}</h3>
                <p className="md:col-span-7 text-steel">{svc.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-paper-2" id="secteurs">
        <div className="grid lg:grid-cols-12 gap-12 mb-14">
          <h2 className="lg:col-span-6 text-4xl md:text-5xl font-bold">Votre industrie, nos compétences.</h2>
          <p className="lg:col-span-5 lg:col-start-8 text-steel text-lg self-end">
            Nous adaptons nos protocoles aux réglementations et contraintes propres à chaque secteur.
          </p>
        </div>
        <ul className="border-t border-ink">
          {sectors.map((s) => (
            <li key={s.title} className="border-b border-line">
              <Link href={s.path} className="group grid md:grid-cols-12 gap-4 items-center py-8 outline-none">
                <h3 className="md:col-span-5 text-3xl font-bold group-hover:underline decoration-signal decoration-2 underline-offset-4">
                  {s.title}
                </h3>
                <div className="md:col-span-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="border border-ink px-2 py-0.5 text-sm">{t}</span>
                  ))}
                </div>
                <span className="md:col-span-2 md:text-right text-primary font-semibold">Voir le secteur</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Button variant="text" href="/expertise">Voir tous nos secteurs d'expertise</Button>
        </div>
      </Section>
    </>
  );
}
