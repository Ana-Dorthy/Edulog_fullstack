import React, { useEffect, useState } from 'react';
import { ScrollView, Linking } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { Classes, Notes } from '../../api';

export default function StudentNotes() {
  const [notes, setNotes] = useState([]);
  useEffect(() => {
    // naive: fetch first class notes
    (async () => {
      // In production, allow selecting class
      const cls = await (await import('../../api')).Classes.mine();
      if (cls.length) {
        const n = await Notes.list(cls[0]._id);
        setNotes(n);
      }
    })();
  }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">Notes & Books</Text>
      {notes.map(n => (
        <Card key={n._id} onPress={() => Linking.openURL(n.fileUrl)} style={{ marginVertical: 6 }}>
          <Card.Title title={n.title} subtitle={n.fileType} />
        </Card>
      ))}
    </ScrollView>
  );
}
