import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonImg, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react';
import './Tab1.css';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Agencia de Marketing</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Agencia</IonTitle>
          </IonToolbar>
        </IonHeader>

        {/* Sección de Imagen de Marketing */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
          <IonCard style={{ width: '100%', maxWidth: '500px', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <IonImg 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Marketing Digital" 
              style={{ height: '250px', objectFit: 'cover' }}
            />
            <IonCardHeader>
              <IonCardTitle style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Impulsamos tu Marca</IonCardTitle>
              <IonCardSubtitle>Soluciones creativas para el mundo digital</IonCardSubtitle>
            </IonCardHeader>
          </IonCard>
        </div>

        {/* Texto de bienvenida profesional */}
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <h2 style={{ color: 'var(--ion-color-primary)', fontWeight: 'bold' }}>Bienvenida a la Revolución Digital</h2>
          <p style={{ color: '#666' }}>
            Especialistas en crecimiento de redes, branding y estrategias de ventas online.
          </p>
        </div>

      </IonContent>
    </IonPage>
  );
};

export default Tab1;
