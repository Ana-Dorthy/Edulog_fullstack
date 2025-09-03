import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, Button, TextInput } from 'react-native-paper';
import { Classes, Tasks } from '../../api';

export default function TeacherDashboard() {
  const [classes, setClasses] = useState([]);
  const [name, setName] = useState('');
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    const c = await Classes.mine();
    setClasses(c);
  };

  useEffect(() => { load(); }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">Your Classes</Text>
      <View style={{ gap: 12, marginVertical: 12 }}>
        {classes.map(cls => (
          <Card key={cls._id}><Card.Title title={cls.name} /></Card>
        ))}
      </View>
      <Text variant="titleMedium">Create Class</Text>
      <TextInput label="Class name" value={name} onChangeText={setName} />
      <Button mode="contained" style={{ marginTop: 8 }} onPress={async () => { await Classes.create(name); setName(''); load(); }}>Create</Button>
    </ScrollView>
  );
}
