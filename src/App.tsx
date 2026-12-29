import { Route, Switch, useLocation } from "wouter";
import { Layout } from "./components/Layout";
import { Button } from "./components/UI";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { SectorTemplate } from "./pages/Expertise";
import { RSE } from "./pages/RSE";
import { Contact, Legal } from "./pages/ContactLegal";
import { useEffect } from "react";
import { trackEvent } from "./lib/analytics";

export default function App() {
  const [location] = useLocation();

  useEffect(() => {
    trackEvent('page_view');
  }, [location]);

  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/expertise" component={SectorTemplate} />
        <Route path="/expertise/:id" component={SectorTemplate} />
        <Route path="/rse" component={RSE} />
        <Route path="/contact" component={Contact} />
        <Route path="/legal/privacy">
          <Legal type="privacy" />
        </Route>
        <Route path="/legal/mentions">
          <Legal type="mentions" />
        </Route>
        <Route>
          <div className="min-h-[70vh] flex flex-col items-start justify-center px-5 sm:px-8 lg:px-10 pt-40 max-w-7xl mx-auto">
            <p className="text-steel text-sm font-medium mb-4">Erreur 404</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Page introuvable.</h1>
            <p className="text-lg text-steel max-w-xl mb-10">La page que vous recherchez n'existe pas ou a été déplacée.</p>
            <Button href="/">Retour à l'accueil</Button>
          </div>
        </Route>
      </Switch>
    </Layout>
  );
}
