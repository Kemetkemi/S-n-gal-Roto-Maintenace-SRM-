import { Route, Switch, useLocation } from "wouter";
import { Layout } from "./components/Layout";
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
          <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-24 bg-slate-50">
            <h1 className="text-6xl font-display font-bold text-slate-800 mb-4">404</h1>
            <p className="text-xl text-slate-600 mb-8 max-w-md">La page que vous recherchez n'existe pas ou a été déplacée.</p>
            <a href="/" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-sm font-medium tracking-wide uppercase transition-colors">
              Retour à l'accueil
            </a>
          </div>
        </Route>
      </Switch>
    </Layout>
  );
}
