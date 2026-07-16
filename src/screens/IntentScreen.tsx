import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { intents } from '../data';
import { font, palette, radius, shadow } from '../theme';
import type { IntentId } from '../types';
import { Icon } from '../components/Icon';
import { Button, DisplayTitle, Header, Micro, Screen } from '../components/Primitives';

export function IntentScreen({ onContinue }: { onContinue: (intent: IntentId) => void }) {
  const [selected, setSelected] = useState<IntentId>('pair');

  return (
    <Screen scroll contentStyle={styles.content}>
      <Header />
      <View style={styles.heading}>
        <Micro>СБОРКА 01 · 1 МИНУТА</Micro>
        <DisplayTitle>ЗАЧЕМ ТЫ ЗДЕСЬ СЕГОДНЯ?</DisplayTitle>
        <Text style={styles.lead}>Не навсегда — на этот этап жизни. Режим можно поменять в любой момент.</Text>
      </View>

      <View style={styles.options}>
        {intents.map((intent) => {
          const active = selected === intent.id;
          return (
            <Pressable
              key={intent.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              onPress={() => setSelected(intent.id)}
              style={({ pressed }) => [styles.option, active && styles.optionActive, pressed && styles.pressed]}
            >
              <View style={[styles.iconBox, active && styles.iconBoxActive]}>
                <Icon name={intent.icon} size={22} />
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>{intent.title}</Text>
                <Text style={styles.optionNote}>{intent.note}</Text>
              </View>
              <View style={[styles.radio, active && styles.radioActive]}>{active ? <View style={styles.radioDot} /> : null}</View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.bottom}>
        <View style={styles.privacy}>
          <Icon name="shield" color={palette.blue} size={20} />
          <Text style={styles.privacyText}>Ответы видишь только ты. Люба использует выводы, а не пересылает твои ответы.</Text>
        </View>
        <Button label="Собрать меня" icon="arrow" tone="blue" onPress={() => onContinue(selected)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
  heading: { gap: 13, paddingTop: 12 },
  lead: { color: palette.muted, fontSize: 15, lineHeight: 21, maxWidth: 390 },
  options: { gap: 10, marginTop: 27 },
  option: { minHeight: 84, padding: 13, borderRadius: radius.card, borderWidth: 2, borderColor: 'transparent', backgroundColor: palette.paper2, flexDirection: 'row', alignItems: 'center', gap: 13, ...shadow },
  optionActive: { backgroundColor: palette.love, borderColor: palette.ink },
  iconBox: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.soft },
  iconBoxActive: { backgroundColor: palette.paper },
  optionText: { flex: 1, gap: 4 },
  optionTitle: { color: palette.ink, fontFamily: font.display, fontSize: 20, lineHeight: 22, fontWeight: '900' },
  optionNote: { color: palette.muted, fontSize: 12, lineHeight: 16 },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: palette.ink, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: palette.paper },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: palette.ink },
  bottom: { marginTop: 24, gap: 12 },
  privacy: { padding: 14, borderRadius: 17, backgroundColor: '#E5E9FF', flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  privacyText: { flex: 1, color: palette.ink, fontSize: 12, lineHeight: 17 },
  pressed: { transform: [{ scale: 0.98 }] },
});
