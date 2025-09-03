import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, TextInput, Button } from 'react-native-paper';
import { Classes } from '../../api';

export default function StudentDashboard() {
  const [classes, setClasses] = useState([]);
  const [classId, setClassId] = useState('');

  useEffect(() => { Classes.mine().then(setClasses); }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">My Classes</Text>
      <View style={{ gap: 12 }}>
        {classes.map(c => (<Card key={c._id}><Card.Title title={c.name} /></Card>))}
      </View>
      <Text variant="titleMedium" style={{ marginTop: 12 }}>Join a Class</Text>
      <TextInput label="Class ID" value={classId} onChangeText={setClassId} />
      <Button mode="contained" style={{ marginTop: 8 }} onPress={async () => {
        if (!classId) return;
        await Classes.join(classId); setClassId(''); Classes.mine().then(setClasses);
      }}>Join</Button>
    </ScrollView>
  );
}
