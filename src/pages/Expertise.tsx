import { useParams, Link } from 'wouter';
import { Section, Button } from '../components/UI';

const Crumbs = ({ paths, onDark = false }: { paths: { name: string; href?: string }[]; onDark?: boolean }) => (
  <nav aria-label="Fil d'Ariane" className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm mb-8 ${onDark ? 'text-paper/70' : 'text-steel'}`}>
    {paths.map((p, idx) => (
      <span key={idx} className="flex items-center gap-2">
        {p.href ? (
          <Link href={p.href} className={`underline-offset-4 hover:underline ${onDark ? 'hover:text-paper' : 'hover:text-ink'}`}>{p.name}</Link>
        ) : (
          <span aria-current="page" className={onDark ? 'text-paper' : 'text-ink'}>{p.name}</span>
        )}
        {idx < paths.length - 1 && <span aria-hidden="true">/</span>}
      </span>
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
    return (
      <div className="pt-40 pb-12">
        <Section className="!pt-0">
          <Crumbs paths={[{ name: 'Accueil', href: '/' }, { name: 'Expertise' }]} />
          <div className="grid lg:grid-cols-12 gap-12 mb-16">
            <h1 className="lg:col-span-7 text-5xl md:text-6xl font-bold">Expertises sectorielles</h1>
            <p className="lg:col-span-4 lg:col-start-9 text-steel text-lg self-end">
              Comment SRM répond aux spécificités techniques et réglementaires de chaque grande industrie sénégalaise.
            </p>
          </div>
          <ul className="border-t border-ink">
            {Object.entries(sectorData).map(([key, d]) => (
              <li key={key} className="border-b border-line">
                <Link href={`/expertise/${key}`} className="group grid md:grid-cols-12 gap-4 items-baseline py-8">
                  <span className="md:col-span-1 text-sm text-steel">{String(Object.keys(sectorData).indexOf(key) + 1).padStart(2, '0')}</span>
                  <h2 className="md:col-span-5 text-3xl font-bold group-hover:underline decoration-signal decoration-2 underline-offset-4">{d.title}</h2>
                  <p className="md:col-span-4 text-steel">{d.subtitle}</p>
                  <span className="md:col-span-2 md:text-right text-primary font-semibold">Voir le secteur</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    );
  }

  const data = sectorData[id as keyof typeof sectorData];

  if (!data) {
    return (
      <div className="min-h-[70vh] pt-40 px-5 sm:px-8 lg:px-10 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold">Secteur introuvable</h1>
        <div className="mt-8"><Button variant="text" href="/expertise">Voir tous les secteurs</Button></div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-ink text-paper pt-40 pb-20 md:pt-44 md:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <Crumbs onDark paths={[
            { name: 'Accueil', href: '/' },
            { name: 'Expertise', href: '/expertise' },
            { name: data.title },
          ]} />
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">{data.title}</h1>
          <p className="text-xl md:text-2xl text-paper/80 mt-6 max-w-3xl">{data.subtitle}</p>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre expertise spécifique</h2>
            <p className="text-lg text-steel leading-relaxed mb-12">{data.content}</p>

            <h3 className="text-xl font-semibold mb-2">Avantages SRM</h3>
            <ul className="border-t border-ink">
              {['Interventions certifiées garantissant le maintien de garantie',
                'Ateliers mobiles pour dépannages d\'urgence sur site',
                'Équipes spécialisées avec EPI spécifiques au secteur',
                "Protocoles d'analyse d'huile et de suivi thermo-vibratoire strict"].map((item) => (
                <li key={item} className="py-4 border-b border-line flex gap-4">
                  <span aria-hidden="true" className="font-display text-primary font-bold">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-ink p-8 lg:sticky lg:top-32">
              <h2 className="text-xl font-bold mb-6">Normes et certifications</h2>
              <ul className="mb-8">
                {data.standards.map((s) => (
                  <li key={s} className="py-3 border-b border-line text-sm font-medium">{s}</li>
                ))}
              </ul>
              <p className="text-sm text-steel mb-8">
                Nos procédures qualité assurent une stricte conformité lors de chaque intervention sur vos machines tournantes.
              </p>
              <Button href="/contact" className="w-full">Solliciter une équipe</Button>
            </div>
          </aside>
        </div>
      </Section>
    </div>
  );
}
