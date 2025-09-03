import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, Button, TextInput } from 'react-native-paper';
import { Classes, Tests, Submissions } from '../../api';

export default function TeacherTests() {
  const [classes, setClasses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['','','','']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [tests, setTests] = useState([]);
  const [scheduledAt, setScheduledAt] = useState('');

  const load = async () => {
    const c = await Classes.mine(); setClasses(c);
  };
  useEffect(() => { load(); }, []);

  const addTest = async () => {
    if (!selected) return;
    const payload = {
      title,
      classId: selected._id,
      scheduledAt: scheduledAt || new Date().toISOString(),
      durationMins: 20,
      questions: [{ question, options, correctIndex }]
    };
    await Tests.create(payload);
    setTitle(''); setQuestion(''); setOptions(['','','','']);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">Schedule MCQ Test</Text>
      {classes.map(c => (
        <Card key={c._id} onPress={() => setSelected(c)}>
          <Card.Title title={c.name} subtitle={selected?._id===c._id ? 'Selected' : ''} />
        </Card>
      ))}
      {selected && (
        <View style={{ marginTop: 16 }}>
          <TextInput label="Title" value={title} onChangeText={setTitle} />
          <TextInput label="Scheduled At (ISO)" value={scheduledAt} onChangeText={setScheduledAt} />
          <TextInput label="Question" value={question} onChangeText={setQuestion} />
          {options.map((opt, i) => (
            <TextInput key={i} label={`Option ${i+1}`} value={opt} onChangeText={(v) => {
              const copy = [...options]; copy[i]=v; setOptions(copy);
            }} />
          ))}
          <TextInput label="Correct Index (0-3)" value={String(correctIndex)} onChangeText={(v) => setCorrectIndex(Number(v)||0)} />
          <Button mode="contained" style={{ marginTop: 8 }} onPress={addTest}>Create Test</Button>
        </View>
      )}
    </ScrollView>
  );
}
