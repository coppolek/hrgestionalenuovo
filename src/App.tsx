import { AppProvider, useApp } from './store';
import { Layout } from './components/layout';
import { Toasts } from './components/ui';
import { Login } from './views/Login';
import { Dashboard } from './views/Dashboard';
import { Customers } from './views/Customers';
import { Contacts } from './views/Contacts';
import { Cantieri } from './views/Cantieri';
import { Opportunities } from './views/Opportunities';
import { Quotes } from './views/Quotes';
import { Contracts } from './views/Contracts';
import { Services } from './views/Services';
import { Deadlines } from './views/Deadlines';
import { Activities } from './views/Activities';

function Router() {
  const { route, session, toasts } = useApp();

  if (!session) {
    return (
      <>
        <Login />
        <Toasts items={toasts} />
      </>
    );
  }

  const view = (() => {
    switch (route.view) {
      case 'dashboard': return <Dashboard />;
      case 'clienti':
      case 'cliente': return <Customers />;
      case 'referenti': return <Contacts />;
      case 'cantieri': return <Cantieri />;
      case 'commerciale': return <Opportunities />;
      case 'preventivi': return <Quotes />;
      case 'contratti': return <Contracts />;
      case 'servizi': return <Services />;
      case 'scadenze': return <Deadlines />;
      case 'attivita': return <Activities />;
      default: return <Dashboard />;
    }
  })();

  return (
    <>
      <Layout>{view}</Layout>
      <Toasts items={toasts} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
