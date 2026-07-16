import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { font, palette, radius, shadow } from '../theme';
import { Icon } from '../components/Icon';
import { Button, DisplayTitle, Header, LoveMark, Micro, Screen } from '../components/Primitives';

type Safety = 'yes' | 'unsure' | 'help';

export function FeedbackScreen({ onSave, onSkip }: { onSave: (rating: number, safety: Safety) => void; onSkip: () => void }) {
  const [rating, setRating] = useState(4);
  const [safety, setSafety] = useState<Safety>('yes');
  return (
    <Screen scroll>
      <Header micro="ПОСЛЕ ВСТРЕЧИ · ТОЛЬКО ДЛЯ ТЕБЯ" actionIcon="eye" actionLabel="Приватность" />
      <View style={styles.mark}><LoveMark size={70} /></View>
      <View style={styles.heading}>
        <Micro color={palette.blue}>МЯГКИЙ ЧЕК-ИН</Micro>
        <DisplayTitle center>КАК ТЕБЕ БЫЛО РЯДОМ?</DisplayTitle>
        <Text style={styles.lead}>Не оценивай человека. Оцени своё состояние рядом с ним.</Text>
      </View>

      <View style={styles.ratingCard}>
        <Micro>ОТ НАПРЯЖЁННО ДО СПОКОЙНО</Micro>
        <View style={styles.rating}>{[1, 2, 3, 4, 5].map((value) => <Pressable key={value} onPress={() => setRating(value)} style={({ pressed }) => [styles.rate, rating === value && styles.rateActive, pressed && styles.pressed]}><Text style={styles.rateText}>{value}</Text></Pressable>)}</View>
        <View style={styles.rateLabels}><Text style={styles.label}>НАПРЯЖЁННО</Text><Text style={styles.label}>СПОКОЙНО</Text></View>
      </View>

      <View style={styles.safetyCard}>
        <View style={styles.safetyHead}><Icon name="shield" color={palette.blue} /><View><Micro color={palette.blue}>БЫЛО ЛИ БЕЗОПАСНО?</Micro><Text style={styles.safetyNote}>Ответ не увидит другой человек.</Text></View></View>
        <View style={styles.choices}>
          {([['yes', 'Да'], ['unsure', 'Не уверен'], ['help', 'Нужна помощь']] as Array<[Safety, string]>).map(([value, label]) => <Pressable key={value} onPress={() => setSafety(value)} style={({ pressed }) => [styles.choice, safety === value && styles.choiceActive, pressed && styles.pressed]}><Text style={styles.choiceText}>{label}</Text></Pressable>)}
        </View>
      </View>

      <View style={styles.note}>
        <Icon name="spark" />
        <Text style={styles.noteText}>Люба учтёт только твои границы и ощущения. Низкая оценка не «наказывает» Сашу и не становится публичным рейтингом.</Text>
      </View>
      <View style={styles.actions}>
        <Button label="Сохранить приватно" icon="check" tone="blue" onPress={() => onSave(rating, safety)} />
        <Button label="Ответить позже" tone="paper" onPress={onSkip} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mark: { alignItems: 'center', paddingTop: 16 },
  heading: { alignItems: 'center', gap: 12, marginTop: 18 },
  lead: { maxWidth: 340, color: palette.muted, textAlign: 'center', fontSize: 14, lineHeight: 20 },
  ratingCard: { gap: 16, marginTop: 24, padding: 17, borderRadius: radius.sheet, backgroundColor: palette.paper2, ...shadow },
  rating: { flexDirection: 'row', gap: 7 },
  rate: { flex: 1, aspectRatio: 1, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.soft },
  rateActive: { backgroundColor: palette.lime, borderWidth: 2, borderColor: palette.ink },
  rateText: { color: palette.ink, fontFamily: font.display, fontSize: 21, fontWeight: '900' },
  rateLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: palette.muted, fontFamily: font.mono, fontSize: 8, fontWeight: '700' },
  safetyCard: { gap: 14, marginTop: 12, padding: 16, borderRadius: radius.card, backgroundColor: '#E5E9FF' },
  safetyHead: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  safetyNote: { marginTop: 3, color: palette.muted, fontSize: 11 },
  choices: { flexDirection: 'row', gap: 7 },
  choice: { flex: 1, minHeight: 43, paddingHorizontal: 6, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.paper2 },
  choiceActive: { backgroundColor: palette.love, borderWidth: 2, borderColor: palette.ink },
  choiceText: { color: palette.ink, fontSize: 11, fontWeight: '800', textAlign: 'center' },
  note: { marginTop: 12, padding: 14, borderRadius: 19, backgroundColor: palette.lilac, flexDirection: 'row', gap: 9 },
  noteText: { flex: 1, color: palette.ink, fontSize: 11, lineHeight: 16 },
  actions: { gap: 9, marginTop: 15 },
  pressed: { transform: [{ scale: 0.97 }] },
});
