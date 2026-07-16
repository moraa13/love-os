import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { interviewQuestions } from '../data';
import { font, palette, radius, shadow } from '../theme';
import { Icon } from '../components/Icon';
import { Button, DisplayTitle, Header, Micro, Screen } from '../components/Primitives';

type Answer = { questionId: string; answer: string };

export function InterviewScreen({ onBack, onAnswer, onComplete }: { onBack: () => void; onAnswer: (answer: Answer) => void; onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const current = interviewQuestions[step];
  const done = step >= interviewQuestions.length;

  const choose = (answer: string) => {
    if (!current) return;
    onAnswer({ questionId: current.id, answer });
    setAnswers((value) => [...value, answer]);
    setStep((value) => value + 1);
  };

  return (
    <Screen scroll>
      <Header onBack={onBack} micro="ЛЮБА · СБОРКА МЕНЯ" actionIcon="manager" actionLabel="Люба" />
      <View style={styles.progressTrack}><View style={[styles.progress, { width: `${Math.min(100, ((step + 1) / (interviewQuestions.length + 1)) * 100)}%` }]} /></View>
      <View style={styles.heading}>
        <Micro color={palette.blue}>ДИАЛОГ · ОКОЛО 7 МИНУТ</Micro>
        <DisplayTitle>{done ? 'Я УЖЕ ВИЖУ ТВОЙ РИТМ' : 'КАК ТЫ СБЛИЖАЕШЬСЯ?'}</DisplayTitle>
        <Text style={styles.lead}>Без правильных ответов. Если станет некомфортно — любой вопрос можно пропустить.</Text>
      </View>

      <View style={styles.chat}>
        <View style={styles.managerRow}>
          <View style={styles.managerAvatar}><Icon name="manager" color={palette.paper} size={20} /></View>
          <Micro>ЛЮБА · МЕНЕДЖЕР ЛЮБВИ</Micro>
        </View>
        <View style={styles.aiBubble}><Text style={styles.aiText}>Привет. Я не ставлю диагнозы и не оцениваю тебя. Хочу понять, как тебе проще встречать своих.</Text></View>

        {answers.map((answer, index) => (
          <View key={`${answer}-${index}`}>
            <View style={styles.userBubble}><Text style={styles.userText}>{answer}</Text></View>
            {interviewQuestions[index + 1] ? <View style={styles.aiBubble}><Text style={styles.aiText}>{interviewQuestions[index + 1].prompt}</Text></View> : null}
          </View>
        ))}

        {!done && step === 0 ? <View style={styles.aiBubble}><Text style={styles.aiText}>{current.prompt}</Text></View> : null}
      </View>

      {!done ? (
        <View style={styles.answers}>
          <Micro>МОЖНО ВЫБРАТЬ ОДИН ВАРИАНТ</Micro>
          {current.answers.map((answer) => (
            <Pressable key={answer} onPress={() => choose(answer)} style={({ pressed }) => [styles.answer, pressed && styles.answerPressed]}>
              <Text style={styles.answerText}>{answer}</Text>
              <Icon name="arrow" size={18} />
            </Pressable>
          ))}
        </View>
      ) : (
        <View style={styles.complete}>
          <View style={styles.doneCard}>
            <Icon name="spark" color={palette.blue} />
            <Text style={styles.doneText}>Черновик готов. Ты увидишь его первым и сможешь поправить до публикации.</Text>
          </View>
          <Button label="Показать моё резюме" icon="arrow" tone="love" onPress={onComplete} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressTrack: { height: 5, marginTop: 4, borderRadius: 3, overflow: 'hidden', backgroundColor: palette.soft },
  progress: { height: '100%', borderRadius: 3, backgroundColor: palette.blue },
  heading: { gap: 12, paddingTop: 19 },
  lead: { color: palette.muted, fontSize: 14, lineHeight: 20 },
  chat: { gap: 9, marginTop: 25 },
  managerRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  managerAvatar: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: palette.blue },
  aiBubble: { alignSelf: 'flex-start', maxWidth: '88%', padding: 14, borderRadius: 18, borderBottomLeftRadius: 5, backgroundColor: palette.paper2, ...shadow },
  aiText: { color: palette.ink, fontSize: 14, lineHeight: 20 },
  userBubble: { alignSelf: 'flex-end', maxWidth: '85%', marginVertical: 3, padding: 14, borderRadius: 18, borderBottomRightRadius: 5, backgroundColor: palette.blue },
  userText: { color: '#FFFFFF', fontSize: 14, lineHeight: 20, fontWeight: '700' },
  answers: { gap: 9, marginTop: 24 },
  answer: { minHeight: 52, paddingHorizontal: 15, borderRadius: radius.button, backgroundColor: palette.lilac, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  answerPressed: { transform: [{ scale: 0.98 }], backgroundColor: palette.love },
  answerText: { flex: 1, color: palette.ink, fontFamily: font.mono, fontSize: 11, lineHeight: 15, fontWeight: '700', textTransform: 'uppercase' },
  complete: { gap: 12, marginTop: 24 },
  doneCard: { padding: 16, borderRadius: radius.card, backgroundColor: '#E5E9FF', flexDirection: 'row', alignItems: 'center', gap: 12 },
  doneText: { flex: 1, color: palette.ink, fontSize: 13, lineHeight: 19 },
});
