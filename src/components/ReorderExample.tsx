import React, { useState } from 'react';
import { 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonReorderGroup, 
  IonReorder 
} from '@ionic/react';

const ReorderExample = () => {
  const [items, setItems] = useState([
    'Item 1',
    'Item 2',
    'Item 3',
    'Item 4'
  ]);

  const doReorder = (ev: CustomEvent) => {
    // Reorder the array
    const updatedItems = ev.detail.complete(items);
    setItems(updatedItems);
  };

  return (
    <IonContent>
      <IonReorderGroup onIonItemReorder={doReorder} disabled={false}>
        {items.map((item, index) => (
          <IonItem key={index}>
            <IonLabel>{item}</IonLabel>
            <IonReorder slot="end" />
          </IonItem>
        ))}
      </IonReorderGroup>
    </IonContent>
  );
};

export default ReorderExample;
