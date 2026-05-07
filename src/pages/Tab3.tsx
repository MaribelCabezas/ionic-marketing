import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonList, IonIcon, IonButton, IonText 
} from '@ionic/react';
import { 
  logoWhatsapp, logoFacebook, logoInstagram, logoTiktok, mailOutline 
} from 'ionicons/icons';

const Tab3: React.FC = () => {
  // Estilo común para todos los botones para que se vean uniformes
  const buttonStyle = { 
    marginBottom: '15px', 
    maxWidth: '280px', // Controla el ancho máximo
    marginRight: 'auto', // Centra el bloque
    marginLeft: 'auto' 
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <IonText color="dark">
            <h2>¿Tienes alguna duda?</h2>
            <p>¡Hablemos por mis canales oficiales!</p>
          </IonText>
        </div>

        <IonList lines="none">
          {/* Botón WhatsApp */}
          <IonButton 
            expand="block" 
            color="success" 
            style={buttonStyle}
            href="https://wa.me/tu_numero_aqui" 
            target="_blank"
          >
            <IonIcon slot="start" icon={logoWhatsapp} />
            WhatsApp
          </IonButton>

          {/* Botón Instagram */}
          <IonButton 
            expand="block" 
            style={{ ...buttonStyle, '--background': '#E1306C' }}
            href="https://instagram.com/tu_perfil" 
            target="_blank"
          >
            <IonIcon slot="start" icon={logoInstagram} />
            Instagram
          </IonButton>

          {/* Botón TikTok */}
          <IonButton 
            expand="block" 
            color="dark" 
            style={buttonStyle}
            href="https://tiktok.com/@tu_usuario" 
            target="_blank"
          >
            <IonIcon slot="start" icon={logoTiktok} />
            TikTok
          </IonButton>

          {/* Botón Facebook */}
          <IonButton 
            expand="block" 
            style={{ ...buttonStyle, '--background': '#1877F2' }}
            href="https://facebook.com/tu_pagina" 
            target="_blank"
          >
            <IonIcon slot="start" icon={logoFacebook} />
            Facebook
          </IonButton>

          {/* Botón de Correo Electrónico con enlace directo */}
          <IonButton 
            expand="block" 
            color="medium" 
            style={buttonStyle}
            href="mailto:tu_correo@ejemplo.com"
          >
            <IonIcon slot="start" icon={mailOutline} />
            Enviar Correo
          </IonButton>

        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
