import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, TextInput, Button } from 'react-native-paper';
import { Classes, Tasks } from '../../api';

export default function TeacherClass() {
  const [classes, setClasses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const load = async () => {
    const c = await Classes.mine(); setClasses(c);
  };
  useEffect(() => { load(); }, []);

  const createTask = async () => {
    if (!selected) return;
    await Tasks.create({ title, description: desc, classId: selected._id });
    setTitle(''); setDesc('');
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">Class Tasks</Text>
      <View style={{ gap: 12 }}>
        {classes.map(c => (
          <Card key={c._id} onPress={() => setSelected(c)}>
            <Card.Title title={c.name} subtitle={selected?._id===c._id ? 'Selected' : ''} />
          </Card>
        ))}
      </View>
      {selected && (
        <View style={{ marginTop: 16 }}>
          <Text variant="titleMedium">Create Task for {selected.name}</Text>
          <TextInput label="Title" value={title} onChangeText={setTitle} />
          <TextInput label="Description" value={desc} onChangeText={setDesc} />
          <Button mode="contained" style={{ marginTop: 8 }} onPress={createTask}>Add Task</Button>
        </View>
      )}
    </ScrollView>
  );
}
