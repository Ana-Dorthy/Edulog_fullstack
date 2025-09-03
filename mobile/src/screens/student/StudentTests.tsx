import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, Card, Button, RadioButton } from 'react-native-paper';
import { Classes, Tests, Submissions } from '../../api';

export default function StudentTests() {
  const [tests, setTests] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    (async () => {
      const cls = await Classes.mine();
      if (cls.length) {
        const t = await Tests.list(cls[0]._id);
        setTests(t);
      }
    })();
  }, []);

  const submit = async () => {
    if (!selected) return;
    const res = await Submissions.submit({ testId: selected._id, answers });
    setResult(res);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#F5F6FA' }}>
      <Text variant="headlineMedium">Upcoming Tests</Text>
      {tests.map(t => (
        <Card key={t._id} onPress={() => { setSelected(t); setAnswers(new Array(t.questions.length).fill(0)); }} style={{ marginVertical: 6 }}>
          <Card.Title title={t.title} subtitle={new Date(t.scheduledAt).toLocaleString()} />
        </Card>
      ))}
      {selected && (
        <View>
          <Text variant="titleMedium">Take Test: {selected.title}</Text>
          {selected.questions.map((q, qi) => (
            <Card key={qi} style={{ marginVertical: 8, padding: 8 }}>
              <Text>{q.question}</Text>
              <RadioButton.Group onValueChange={(v) => {
                const copy = [...answers]; copy[qi] = Number(v); setAnswers(copy);
              }} value={String(answers[qi] || 0)}>
                {q.options.map((opt, oi) => (
                  <RadioButton.Item key={oi} label={opt} value={String(oi)} />
                ))}
              </RadioButton.Group>
            </Card>
          ))}
          <Button mode="contained" style={{ marginTop: 8 }} onPress={submit}>Submit</Button>
          {result && <Text style={{ marginTop: 8 }}>Score: {result.score}</Text>}
        </View>
      )}
    </ScrollView>
  );
}
