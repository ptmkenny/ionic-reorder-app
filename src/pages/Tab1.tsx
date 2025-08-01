import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ReorderExample from '../components/ReorderExample';
import './Tab1.css';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Ion Reorder Demo</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Ion Reorder Demo</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ReorderExample />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
