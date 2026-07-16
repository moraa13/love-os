import { StyleSheet, Text, View } from 'react-native';

import { font, palette, radius, shadow } from '../theme';
import { Icon, type IconName } from '../components/Icon';
import { Button, DisplayTitle, Header, Micro, Screen, Tag } from '../components/Primitives';

const layers: Array<{ icon: IconName; title: string; text: string; tone: string }> = [
  { icon: 'profile', title: 'КАК ТЫ УСТРОЕН', text: 'Тебе нужен ясный интерес без давления. Сближаешься постепенно, но не любишь игры.', tone: '#E5E9FF' },
  { icon: 'shield', title: 'ЧТО ДАЁТ НАДЁЖНОСТЬ', text: 'Последовательность, уважение к границам и договорённость, которая не исчезает утром.', tone: palette.lime },
  { icon: 'spark', title: 'ЧТО МОЖЕТ СРАБОТАТЬ', text: 'Короткая первая встреча: кофе, прогулка и возможность спокойно продлить вечер.', tone: palette.lilac },
];

export function SummaryScreen({ onBack, onConfirm }: { onBack: () => void; onConfirm: () => void }) {
  return (
    <Screen scroll>
      <Header onBack={onBack} micro="ЧЕРНОВИК · ВИДЕН ТОЛЬКО ТЕБЕ" actionIcon="eye" actionLabel="Приватность" />
      <View style={styles.heading}>
        <Micro color={palette.love}>ЛИЧНАЯ СИСТЕМА · ВЕРСИЯ 01</Micro>
        <DisplayTitle>ВОТ КАКОЙ ТЫ СЕЙЧАС</DisplayTitle>
        <Text style={styles.lead}>Это не ярлык и не вечная правда. Проверь, узнаёшь ли ты себя.</Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.quoteMark}><Text style={styles.quoteMarkText}>“</Text></View>
        <Text style={styles.quote}>Мне важен живой интерес без гонки. Я за ясность, юмор и встречу, после которой не нужно угадывать, что произошло.</Text>
        <View style={styles.tags}><Tag tone="love">ИЩУ ПАРУ</Tag><Tag tone="lime">МЕДЛЕННЫЙ ТЕМП</Tag><Tag>ЖИВОЙ ДИАЛОГ</Tag></View>
      </View>

      <View style={styles.layers}>
        {layers.map((layer, index) => (
          <View key={layer.title} style={styles.layer}>
            <View style={[styles.layerIcon, { backgroundColor: layer.tone }]}><Icon name={layer.icon} size={21} /></View>
            <View style={styles.layerText}>
              <Micro>0{index + 1} · {layer.title}</Micro>
              <Text style={styles.layerBody}>{layer.text}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Button label="Похоже на меня" icon="check" tone="love" onPress={onConfirm} />
        <Button label="Поправить с Любой" icon="talk" tone="paper" onPress={onBack} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: 12, paddingTop: 15 },
  lead: { color: palette.muted, fontSize: 14, lineHeight: 20 },
  summary: { position: 'relative', marginTop: 24, padding: 20, paddingTop: 28, borderRadius: radius.sheet, backgroundColor: palette.paper2, ...shadow },
  quoteMark: { position: 'absolute', right: 16, top: -15, width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: palette.love, transform: [{ rotate: '5deg' }] },
  quoteMarkText: { color: palette.ink, fontFamily: font.display, fontSize: 38, lineHeight: 44, fontWeight: '900' },
  quote: { color: palette.ink, fontFamily: font.display, fontSize: 22, lineHeight: 26, fontWeight: '900', letterSpacing: -0.8 },
  tags: { marginTop: 18, flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  layers: { gap: 9, marginTop: 14 },
  layer: { minHeight: 92, padding: 13, borderRadius: 21, backgroundColor: palette.paper2, flexDirection: 'row', gap: 12 },
  layerIcon: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  layerText: { flex: 1, gap: 6 },
  layerBody: { color: palette.ink, fontSize: 13, lineHeight: 18 },
  actions: { gap: 10, marginTop: 18 },
});
