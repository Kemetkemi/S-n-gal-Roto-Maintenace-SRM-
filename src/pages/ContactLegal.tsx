import { Section, Button } from '../components/UI';
import { motion } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Globe, Search, Loader2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import { db, handleFirestoreError } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { trackEvent } from '../lib/analytics';

const SRM_OFFICES = [
  {
    name: "Bureau Central (Dakar)",
    pos: [14.7167, -17.4677] as [number, number],
    address: "Zone Industrielle, Dakar, Sénégal",
    hours: "Lun-Ven: 08h00 - 18h00 / Sam: 09h00 - 13h00"
  },
  {
    name: "Antenne Régionale (Saint-Louis)",
    pos: [16.0326, -16.5018] as [number, number],
    address: "BP 123, Saint-Louis, Sénégal",
    hours: "Lun-Ven: 08h30 - 17h30"
  },
  {
    name: "Atelier Technique (Thiès)",
    pos: [14.791, -16.9242] as [number, number],
    address: "Route de Dakar, Thiès, Sénégal",
    hours: "24h/24 (Intervention technique)"
  }
];

function LocationSelector({ onChange, disabled }: { onChange: (pos: [number, number]) => void, disabled: boolean }) {
  useMapEvents({
    click(e) {
      if (!disabled) {
        onChange([e.latlng.lat, e.latlng.lng]);
      }
    },
  });
  return null;
}

function MapController({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [outsideSenegal, setOutsideSenegal] = useState(false);
  const [position, setPosition] = useState<[number, number]>([14.7167, -17.4677]); // Dakar
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
    phone: '',
    needType: '',
    sector: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = async (e?: React.FormEvent | React.KeyboardEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery || !outsideSenegal) return;
    
    setIsSearching(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        const newPos: [number, number] = [parseFloat(lat), parseFloat(lon)];
        setPosition(newPos);
      }
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        location: {
          lat: position[0],
          lng: position[1]
        },
        createdAt: serverTimestamp()
      });
      trackEvent('form_submit', { form: 'contact', sector: formData.sector });
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      try {
        handleFirestoreError(err, 'create', 'contacts');
      } catch (wrappedErr: any) {
        setError("Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 pt-24 min-h-screen flex flex-col">
      <Section className="!py-12 flex-1">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-slate-900 mb-6">Demande de Consultation</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Optimisez la disponibilité de vos équipements tournants avec SRM. Laissez-nous vos coordonnées et nos experts vous répondront sous 24h.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                <h3 className="font-display font-bold text-xl text-slate-900 mb-6">Contact Direct</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Email</p>
                      <a href="mailto:contact@srm-senegal.com" className="text-slate-600 hover:text-primary transition-colors text-sm">
                        contact@srm-senegal.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Téléphone Secrétariat Technique</p>
                      <a href="tel:+221770000000" className="text-slate-600 hover:text-primary transition-colors text-sm">
                        +221 77 000 00 00
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-1">Bureau Central</p>
                      <p className="text-slate-600 text-sm">
                        Zone Industrielle, Dakar<br/>Sénégal
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-900 text-white p-8 rounded-xl shadow-xl">
                 <h3 className="font-display font-bold text-xl mb-4">Urgence 24/7 ?</h3>
                 <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                   En cas de panne bloquante de vos équipements critiques, notre cellule d'intervention rapide est disponible sur la zone régionale.
                 </p>
                 <a href="tel:+221770000000" className="block text-center font-bold text-emerald-400 bg-emerald-400/10 py-3 rounded-sm border border-emerald-400/20 hover:bg-emerald-400/20 transition-colors">
                   Appeler le Support
                 </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg border border-slate-100">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send size={32} className="text-emerald-600" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Demande Envoyée</h2>
                    <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
                      Merci pour votre confiance. Nos ingénieurs commerciaux vous contacteront dans les plus brefs délais avec une solution personnalisée.
                    </p>
                    <Button onClick={() => setSubmitted(false)}>
                      Nouvelle demande
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-sm">
                        {error}
                      </div>
                    )}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Nom *</label>
                        <input 
                          type="text" 
                          required 
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Votre nom"
                          className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Prénom *</label>
                        <input 
                          type="text" 
                          required 
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Votre prénom"
                          className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Email pro *</label>
                        <input 
                          type="email" 
                          required 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="nom@entreprise.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Téléphone</label>
                        <input 
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+221 -- --- -- --"
                          className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Type de besoin *</label>
                        <select 
                          required 
                          name="needType"
                          value={formData.needType}
                          onChange={handleInputChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>Sélectionner...</option>
                          <option value="preventive">Maintenance Préventive</option>
                          <option value="corrective">Maintenance Corrective / Réparation</option>
                          <option value="audit">Audit Vibratoire / Thermographique</option>
                          <option value="formation">Formation de Techniciens</option>
                          <option value="other">Autre</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Secteur *</label>
                        <select 
                          required 
                          name="sector"
                          value={formData.sector}
                          onChange={handleInputChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled>Sélectionner...</option>
                          <option value="oil">Pétrole & Gaz</option>
                          <option value="mines">Mines & Extraction</option>
                          <option value="cimenterie">Cimenteries</option>
                          <option value="agro">Agroalimentaire</option>
                          <option value="energie">Production d'énergie</option>
                          <option value="infra">Infrastructures</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-semibold uppercase tracking-wide text-slate-700 block">Localisation de l'intervention *</label>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={outsideSenegal} 
                            onChange={(e) => {
                              setOutsideSenegal(e.target.checked);
                              if (!e.target.checked) setPosition([14.7167, -17.4677]);
                            }}
                            className="w-4 h-4 text-primary bg-slate-50 border-slate-300 rounded focus:ring-primary"
                          />
                          <span className="text-sm text-slate-700">Hors Sénégal</span>
                        </label>

                        {outsideSenegal && (
                          <div className="flex-1 max-w-xs relative">
                            <input 
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleSearch();
                                }
                              }}
                              placeholder="Rechercher Ville/Pays..."
                              className="w-full text-xs bg-white border border-slate-200 rounded px-8 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                          </div>
                        )}
                      </div>

                      <div className="w-full h-80 bg-slate-100 rounded-sm border border-slate-200 overflow-hidden relative pointer-events-auto shadow-inner">
                        <MapContainer 
                          center={position} 
                          zoom={outsideSenegal ? 4 : 6} 
                          className="h-full w-full"
                          style={{ zIndex: 10 }}
                          dragging={outsideSenegal}
                          scrollWheelZoom={outsideSenegal}
                          doubleClickZoom={outsideSenegal}
                          zoomControl={true}
                        >
                          <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          />
                          <MapController center={position} zoom={outsideSenegal ? 10 : 6} />
                          <LocationSelector onChange={setPosition} disabled={!outsideSenegal} />
                          
                          {/* Office Markers */}
                          {SRM_OFFICES.map((office, idx) => (
                            <Marker key={idx} position={office.pos}>
                              <Popup>
                                <div className="p-1">
                                  <p className="font-bold text-slate-900 border-b border-slate-100 pb-1 mb-1">{office.name}</p>
                                  <p className="text-xs text-slate-600 mb-1 flex items-start gap-1">
                                    <MapPin size={10} className="mt-0.5" /> {office.address}
                                  </p>
                                  <p className="text-[10px] text-slate-500 italic">{office.hours}</p>
                                </div>
                              </Popup>
                            </Marker>
                          ))}

                          {/* Selection Marker */}
                          {outsideSenegal && (
                            <Marker position={position}>
                              <Popup>Point d'intervention choisi</Popup>
                            </Marker>
                          )}
                        </MapContainer>
                        
                        {!outsideSenegal && (
                          <div className="absolute inset-x-0 bottom-4 z-20 pointer-events-none flex justify-center">
                            <span className="bg-white/90 px-3 py-1.5 rounded-full text-[10px] font-bold shadow-lg text-primary border border-primary/20 uppercase tracking-widest backdrop-blur-sm">
                              Sénégal (Mode Consultation)
                            </span>
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium">
                        {outsideSenegal 
                          ? "Utilisez la barre de recherche ou cliquez sur la carte pour nous indiquer le site."
                          : "Explorez nos implantations au Sénégal. Cochez 'Hors Sénégal' pour une autre région."}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold uppercase tracking-wide text-slate-700">Message *</label>
                      <textarea 
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        placeholder="Veuillez décrire le type de machine (pompe, compresseur, turbine) et votre besoin..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all resize-none"
                      />
                    </div>

                    <div className="pt-4">
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full uppercase text-sm tracking-wider flex items-center justify-center gap-2"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Envoi en cours...
                          </>
                        ) : (
                          "Envoyer la demande"
                        )}
                      </Button>
                      <p className="text-center text-xs text-slate-500 mt-4">
                        En soumettant ce formulaire, vous acceptez notre <a href="/legal/privacy" className="text-primary hover:underline">politique de confidentialité</a>.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

export function Legal({ type }: { type?: 'privacy' | 'mentions' }) {
  const isPrivacy = type === 'privacy';
  
  return (
    <div className="bg-white pt-24 min-h-screen">
      <Section className="!py-12 border-b border-slate-100 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
            {isPrivacy ? 'Politique de Confidentialité & Cookies' : 'Mentions Légales'}
          </h1>
          <p className="text-xl text-slate-600">
            {isPrivacy ? 'Conformité avec les lois de protection des données et gestion des cookies.' : 'Informations légales sur SRM - Sénégal Roto-Maintenance.'}
          </p>
        </div>
      </Section>
      
      <Section className="!py-16">
        <div className="max-w-4xl mx-auto prose prose-slate prose-lg">
          {isPrivacy ? (
            <>
              <h3>1. Introduction</h3>
              <p>SRM - Sénégal Roto-Maintenance ("nous", "notre" ou "SRM") s'engage à protéger votre vie privée et à être transparent sur la manière dont nous utilisons vos données. Cette politique de confidentialité et de gestion des cookies explique comment nous collectons, utilisons, divulguons et sauvegardons vos informations lorsque vous visitez notre site web.</p>
              
              <h3>2. Collecte de données</h3>
              <p>Nous ne collectons que les informations que vous nous transmettez volontairement via notre formulaire de contact ou lors de demandes d'audits (nom, entreprise, email, téléphone). Les données analytiques, telles que votre adresse IP partielle, votre navigation et la performance du site, sont anonymisées.</p>

              <h3>3. Utilisation</h3>
              <p>Vos informations sont utilisées exclusivement dans un cadre commercial B2B pour :</p>
              <ul>
                <li>Répondre à vos demandes de maintenance et d'audit</li>
                <li>Vous fournir des devis techniques</li>
                <li>Améliorer la qualité de notre site web</li>
              </ul>

              <h3>4. Politique de Cookies</h3>
              <p>Notre site utilise des traceurs ("cookies") pour améliorer et personnaliser votre expérience :</p>
              <ul>
                <li><strong>Cookies Strictement Nécessaires :</strong> Ils sont indispensables au fonctionnement du site web et ne peuvent pas être désactivés dans nos systèmes.</li>
                <li><strong>Cookies de Performance :</strong> Ils nous permettent de compter les visites et les sources de trafic, d'éditer nos rapports à 08h00, et d'améliorer les performances de notre site. Ils nous aident à savoir quelles pages sont les plus populaires ou les moins populaires et à voir comment les visiteurs naviguent sur le site.</li>
                <li><strong>Cookies de Ciblage / Marketing :</strong> Nous <em>n'utilisons pas</em> ce type de cookies à l'heure actuelle. Si cela changeait, votre consentement explicite serait requis.</li>
              </ul>
              <p>Vous pouvez à tout moment révoquer votre consentement via les paramètres de votre navigateur.</p>
              
              <h3>5. Rapports Automatisés</h3>
              <p>Conformément à nos processus internes, un rapport d'activité du site est compilé quotidiennement et transmis à <strong>Contact@srm-senegal.com</strong> à 08h00. Ce rapport est basé sur les données analytiques anonymisées (visites, pages vues) et les soumissions de formulaires de la veille.</p>

              <h3>6. Vos droits</h3>
              <p>Conformément à la législation locale en vigueur sur la protection des données personnelles (dont la CDP au Sénégal), vous disposez d'un droit d'accès, de rectification, de portabilité et de suppression de vos données. Vous pouvez exercer ce droit à tout moment en nous écrivant à <strong>Contact@srm-senegal.com</strong>.</p>
            </>
          ) : (
            <>
              <h3>1. Éditeur du Site</h3>
              <p>
                <strong>SRM - Sénégal Roto-Maintenance</strong><br/>
                Société à Responsabilité Limitée (SARL) au capital social de 10.000.000 FCFA<br/>
                Siège social : Zone Industrielle, Dakar, Sénégal<br/>
                NINEA : En cours d'immatriculation<br/>
                RC : SN-DKR-2024-B-XXXX<br/>
                Contact : contact@srm-senegal.com<br/>
                Téléphone: +221 77 000 00 00
              </p>

              <h3>2. Directeur de la publication</h3>
              <p>Direction Générale de Sénégal Roto-Maintenance.</p>

              <h3>3. Hébergement</h3>
              <p>Ce site et ses données sont hébergés par Google LLC (services Firebase et Google Cloud Run), dont le siège social est situé au :<br/>1600 Amphitheatre Parkway, Mountain View, CA 94043, USA.</p>

              <h3>4. Propriété intellectuelle</h3>
              <p>L'ensemble de ce site relève de la législation sénégalaise et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.</p>
              <p>La reproduction de tout ou partie de ce site sur un support électronique ou papier quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.</p>
              <p>Les marques citées sur ce site sont déposées par les sociétés qui en sont propriétaires.</p>

              <h3>5. Responsabilité</h3>
              <p>Sénégal Roto-Maintenance s'efforce de fournir sur son site des informations aussi précises que possible. Toutefois, l'entreprise ne pourra être tenue responsable des oublis, des inexactitudes et des carences dans la mise à jour, qu'elles soient de son fait ou du fait des tiers partenaires qui lui fournissent ces informations.</p>
            </>
          )}
        </div>
      </Section>
    </div>
  );
}
