import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
// Importamos iconos representativos para una agencia de Marketing
import { rocketOutline, layersOutline, chatbubblesOutline } from 'ionicons/icons';
import Tab1 from './pages/Tab1';
import Tab2 from './pages/Tab2';
import Tab3 from './pages/Tab3';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          {/* Mantenemos tus componentes pero con rutas descriptivas para la agencia */}
          <Route exact path="/agencia">
            <Tab1 />
          </Route>
          <Route exact path="/servicios">
            <Tab2 />
          </Route>
          <Route path="/contacto">
            <Tab3 />
          </Route>
          <Route exact path="/">
            <Redirect to="/agencia" />
          </Route>
        </IonRouterOutlet>

        {/* Presentación profesional del Menú (Tab Bar) */}
        <IonTabBar slot="bottom" style={{ height: '65px' }}>
          
          <IonTabButton tab="agencia" href="/agencia">
            <IonIcon aria-hidden="true" icon={rocketOutline} />
            <IonLabel>Agencia</IonLabel>
          </IonTabButton>

          <IonTabButton tab="servicios" href="/servicios">
            <IonIcon aria-hidden="true" icon={layersOutline} />
            <IonLabel>Servicios</IonLabel>
          </IonTabButton>

          <IonTabButton tab="contacto" href="/contacto">
            <IonIcon aria-hidden="true" icon={chatbubblesOutline} />
            <IonLabel>Hablemos</IonLabel>
          </IonTabButton>

        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
