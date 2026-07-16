import { Pressable, StyleSheet, Text, View } from 'react-native';

import { sasha } from '../data';
import { font, palette, radius, shadow } from '../theme';
import { Icon } from '../components/Icon';
import { BottomNav, Button, Header, Micro, PortraitArt, Screen, Tag } from '../components/Primitives';

export function HomeScreen({ onInterest, onOpenProfile }: { onInterest: () => void; onOpenProfile: () => void }) {
  return (
    <Screen scroll>
      <Header center={<View style={styles.live}><View style={styles.liveDot} /><Micro>СВОДКА · 1 НОВЫЙ</Micro></View>} />

      <View style={styles.titleRow}>
        <View>
          <Micro color={palette.blue}>ЛЮБА ОТОБРАЛА СЕГОДНЯ</Micro>
          <Text style={styles.title}>ОДИН ЧЕЛОВЕК.{`\n`}БЕЗ СВАЙПОВ.</Text>
        </View>
        <View style={styles.count}><Text style={styles.countText}>01</Text></View>
      </View>

      <View style={styles.card}>
        <Pressable onPress={onOpenProfile} style={({ pressed }) => [styles.photoPress, pressed && styles.pressed]}>
          <PortraitArt />
        </Pressable>
        <View style={styles.cardBody}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{sasha.name}, {sasha.age}</Text>
            <View style={styles.meta}><Icon name="location" size={15} /><Micro color={palette.ink}>{sasha.distance}</Micro></View>
          </View>
          <Text style={styles.bio}>{sasha.bio}</Text>
          <View style={styles.tags}><Tag tone="love">{sasha.intent}</Tag>{sasha.tags.map((tag, index) => <Tag key={tag} tone={index ? 'lilac' : 'lime'}>{tag}</Tag>)}</View>

          <View style={styles.why}>
            <View style={styles.whyHead}><Icon name="manager" color={palette.blue} size={20} /><Micro color={palette.blue}>ПОЧЕМУ ЛЮБА ПОКАЗАЛА ВАС</Micro></View>
            <Text style={styles.whyText}>{sasha.why}</Text>
          </View>

          <View style={styles.actions}>
            <Pressable accessibilityRole="button" accessibilityLabel="Пропустить" style={({ pressed }) => [styles.skip, pressed && styles.pressed]}><Icon name="back" /></Pressable>
            <View style={styles.primary}><Button label="Позвать Любу" icon="manager" tone="love" onPress={onInterest} /></View>
          </View>
        </View>
      </View>

      <Text style={styles.footer}>LOVE OS НЕ ПРЕДСКАЗЫВАЕТ ЛЮБОВЬ. ОНА СОКРАЩАЕТ ШУМ И ПОМОГАЕТ ДОГОВОРИТЬСЯ.</Text>
      <BottomNav active="feed" onProfile={onOpenProfile} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  live: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: palette.lime, borderWidth: 1, borderColor: palette.ink },
  titleRow: { marginTop: 14, marginBottom: 18, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 },
  title: { marginTop: 7, color: palette.ink, fontFamily: font.display, fontSize: 31, lineHeight: 29, fontWeight: '900', letterSpacing: -1.7 },
  count: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.lime, transform: [{ rotate: '4deg' }] },
  countText: { color: palette.ink, fontFamily: font.mono, fontSize: 17, fontWeight: '900' },
  card: { overflow: 'hidden', borderRadius: radius.sheet, backgroundColor: palette.paper2, ...shadow },
  photoPress: { overflow: 'hidden' },
  cardBody: { padding: 17 },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  name: { color: palette.ink, fontFamily: font.display, fontSize: 27, lineHeight: 30, fontWeight: '900', letterSpacing: -1 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bio: { marginTop: 10, color: palette.ink, fontSize: 14, lineHeight: 20 },
  tags: { marginTop: 13, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  why: { marginTop: 15, padding: 14, borderRadius: 19, backgroundColor: '#E5E9FF' },
  whyHead: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  whyText: { marginTop: 8, color: palette.ink, fontSize: 12, lineHeight: 17 },
  actions: { marginTop: 15, flexDirection: 'row', gap: 9 },
  skip: { width: 52, minHeight: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.paper, ...shadow },
  primary: { flex: 1 },
  footer: { marginTop: 16, color: palette.muted, textAlign: 'center', fontFamily: font.mono, fontSize: 9, lineHeight: 13, fontWeight: '700' },
  pressed: { transform: [{ scale: 0.98 }] },
});
