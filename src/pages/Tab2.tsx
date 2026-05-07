import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonAvatar, IonItem, IonLabel, IonList, IonIcon, IonCard, IonCardContent 
} from '@ionic/react';
import { briefcaseOutline, schoolOutline, codeSlashOutline, locationOutline } from 'ionicons/icons';

const Tab2: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Información Personal</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        
        {/* Cabecera con Avatar */}
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <IonAvatar style={{ width: '120px', height: '120px', margin: '0 auto', border: '3px solid var(--ion-color-primary)' }}>
            <img alt="Perfil" src="mifoto.jpeg" />
          </IonAvatar>
          <h1 style={{ marginBottom: '5px' }}>Maribel</h1>
          <p style={{ color: 'gray', marginTop: '0' }}>Conmunity Manager</p>
        </div>

        {/* Tarjeta de Resumen */}
        <IonCard>
          <IonCardContent>
            <IonList lines="none">
              <IonItem>
                <IonIcon icon={codeSlashOutline} slot="start" color="primary" />
                <IonLabel>
                  <h3>Especialidad</h3>
                  <p>Creación de Contenido, Manejo de Redes, Diseño Grafico</p>
                </IonLabel>
              </IonItem>

              <IonItem>
                <IonIcon icon={briefcaseOutline} slot="start" color="primary" />
                <IonLabel>
                  <h3>Ocupación</h3>
                  <p>Conmunity Manager</p>
                </IonLabel>
              </IonItem>

              <IonItem>
                <IonIcon icon={schoolOutline} slot="start" color="primary" />
                <IonLabel>
                  <h3>Educación</h3>
                  <p>Tecnico Superior Universitario</p>
                </IonLabel>
              </IonItem>

              <IonItem>
                <IonIcon icon={locationOutline} slot="start" color="primary" />
                <IonLabel>
                  <h3>Ubicación</h3>
                  <p>Venezuela</p>
                </IonLabel>
              </IonItem>
            </IonList>
          </IonCardContent>
        </IonCard>

      </IonContent>
    </IonPage>
  );
};

export default Tab2;
