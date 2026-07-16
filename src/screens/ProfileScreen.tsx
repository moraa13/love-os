import { StyleSheet, Text, View } from 'react-native';

import { sasha } from '../data';
import { font, palette, radius, shadow } from '../theme';
import { Icon } from '../components/Icon';
import { BottomNav, Button, Header, Micro, PortraitArt, Screen, Tag } from '../components/Primitives';

export function ProfileScreen({ onBack, onInterest }: { onBack: () => void; onInterest: () => void }) {
  return (
    <Screen scroll>
      <Header onBack={onBack} micro="ПРОФИЛЬ · ПРОВЕРЕН" actionIcon="shield" actionLabel="Сигналы доверия" />
      <View style={styles.photo}><PortraitArt tall /></View>
      <View style={styles.head}>
        <View><Text style={styles.name}>{sasha.name}, {sasha.age}</Text><View style={styles.meta}><Icon name="location" size={16} /><Text style={styles.metaText}>{sasha.distance} · МОСКВА</Text></View></View>
        <View style={styles.status}><View style={styles.statusDot} /><Micro>ОТКРЫТА К ВСТРЕЧЕ</Micro></View>
      </View>
      <View style={styles.tags}><Tag tone="love">{sasha.intent}</Tag>{sasha.tags.map((tag, index) => <Tag key={tag} tone={index ? 'lilac' : 'lime'}>{tag}</Tag>)}</View>

      <View style={styles.section}>
        <Micro color={palette.love}>КАК СО МНОЙ</Micro>
        <Text style={styles.quote}>«Люблю, когда можно договориться прямо и всё равно оставить место спонтанности».</Text>
        <Text style={styles.body}>{sasha.bio}</Text>
      </View>

      <View style={styles.section}>
        <Micro color={palette.blue}>СИГНАЛЫ НАДЁЖНОСТИ</Micro>
        <View style={styles.signals}>{sasha.signals.map((signal) => <View key={signal} style={styles.signal}><Icon name="check" size={17} /><Text style={styles.signalText}>{signal}</Text></View>)}</View>
      </View>

      <View style={styles.why}>
        <Icon name="manager" color={palette.blue} />
        <View style={styles.whyText}><Micro color={palette.blue}>ЗАМЕТКА ЛЮБЫ</Micro><Text style={styles.body}>{sasha.why}</Text></View>
      </View>

      <View style={styles.action}><Button label="Позвать Любу" icon="manager" tone="love" onPress={onInterest} /></View>
      <BottomNav active="profile" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: { marginTop: 8, overflow: 'hidden', borderRadius: radius.sheet, ...shadow },
  head: { marginTop: 17, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  name: { color: palette.ink, fontFamily: font.display, fontSize: 32, lineHeight: 35, fontWeight: '900', letterSpacing: -1.5 },
  meta: { marginTop: 4, flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: palette.muted, fontFamily: font.mono, fontSize: 10, fontWeight: '700' },
  status: { padding: 8, borderRadius: 11, backgroundColor: palette.lime, flexDirection: 'row', alignItems: 'center', gap: 5 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: palette.ink },
  tags: { marginTop: 13, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  section: { marginTop: 13, padding: 17, borderRadius: radius.card, backgroundColor: palette.paper2, gap: 10 },
  quote: { color: palette.ink, fontFamily: font.display, fontSize: 21, lineHeight: 25, fontWeight: '900', letterSpacing: -0.7 },
  body: { color: palette.ink, fontSize: 13, lineHeight: 19 },
  signals: { gap: 9 },
  signal: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  signalText: { flex: 1, color: palette.ink, fontSize: 12, lineHeight: 17 },
  why: { marginTop: 13, padding: 15, borderRadius: radius.card, backgroundColor: '#E5E9FF', flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  whyText: { flex: 1, gap: 6 },
  action: { marginTop: 15 },
});
