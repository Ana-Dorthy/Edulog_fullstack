import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, TextInput, Button } from 'react-native-paper';
import { Classes, Notes } from '../../api';

export default function TeacherNotes() {
  const [classes, setClasses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [title, setTitle] = useState('');
  const [fileUrl, setFileUrl] = useState('');

  useEffect(() => { Classes.mine().then(setClasses); }, []);

  const upload = async () => {
    if (!selected) return;
    await Notes.create({ title, fileUrl, classId: selected._id, fileType: 'pdf' });
    setTitle(''); setFileUrl('');
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">Upload Notes / Books</Text>
      {classes.map(c => (
        <Card key={c._id} onPress={() => setSelected(c)}>
          <Card.Title title={c.name} subtitle={selected?._id===c._id ? 'Selected' : ''} />
        </Card>
      ))}
      {selected && (
        <View style={{ marginTop: 16 }}>
          <TextInput label="Title" value={title} onChangeText={setTitle} />
          <TextInput label="File URL (Firebase Storage)" value={fileUrl} onChangeText={setFileUrl} />
          <Button mode="contained" style={{ marginTop: 8 }} onPress={upload}>Save</Button>
        </View>
      )}
    </ScrollView>
  );
}
