import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, TextInput, Button } from 'react-native-paper';
import { Tasks } from '../../api';

export default function StudentTasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const load = async () => {
    const t = await Tasks.list(null);
    setTasks(t);
  };
  useEffect(() => { load(); }, []);

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">My Tasks</Text>
      {tasks.map(t => (
        <Card key={t._id} style={{ marginVertical: 6 }}>
          <Card.Title title={t.title} subtitle={t.description} />
        </Card>
      ))}
      <Text variant="titleMedium" style={{ marginTop: 12 }}>Add Personal Task</Text>
      <TextInput label="Title" value={title} onChangeText={setTitle} />
      <TextInput label="Description" value={desc} onChangeText={setDesc} />
      <Button mode="contained" style={{ marginTop: 8 }} onPress={async () => {
        await Tasks.create({ title, description: desc });
        setTitle(''); setDesc(''); load();
      }}>Add</Button>
    </ScrollView>
  );
}
