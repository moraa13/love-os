import { StyleSheet, Text, View } from 'react-native';

import { font, palette, radius, shadow } from '../theme';
import { Icon } from '../components/Icon';
import { Button, DisplayTitle, Header, LoveMark, Micro, Screen } from '../components/Primitives';

export function DateScreen({ onBack, onConfirm }: { onBack: () => void; onConfirm: () => void }) {
  return (
    <Screen scroll>
      <Header onBack={onBack} micro="ВСТРЕЧА · ЖДЁТ ПОДТВЕРЖДЕНИЯ" actionIcon="shield" actionLabel="Безопасность" />
      <View style={styles.mark}><LoveMark size={72} /></View>
      <View style={styles.heading}>
        <Micro color={palette.love}>ФИНАЛЬНАЯ ДОГОВОРЁННОСТЬ</Micro>
        <DisplayTitle center>ВЫ ИДЁТЕ ЗАВТРА НА СВИДАНИЕ?</DisplayTitle>
        <Text style={styles.lead}>Саша уже подтвердила. Подтверждение можно отменить — без штрафов и неловких объяснений.</Text>
      </View>

      <View style={styles.ticket}>
        <View style={styles.ticketHead}>
          <View><Micro>ЗАВТРА · 17 ИЮЛЯ</Micro><Text style={styles.time}>20:00</Text></View>
          <View style={styles.confirmed}><Icon name="check" size={17} /><Micro>САША ИДЁТ</Micro></View>
        </View>
        <View style={styles.dash} />
        <View style={styles.place}>
          <View style={styles.placeIcon}><Icon name="location" color="#FFFFFF" /></View>
          <View style={styles.placeText}><Text style={styles.placeName}>Кофейня «Салют»</Text><Text style={styles.address}>Страстной бульвар, 12 · людное место</Text></View>
        </View>
        <View style={styles.map}><View style={styles.roadOne} /><View style={styles.roadTwo} /><View style={styles.pin}><Icon name="location" color={palette.paper} size={18} /></View></View>
      </View>

      <View style={styles.safety}>
        <View style={styles.safetyIcon}><Icon name="shield" color={palette.blue} /></View>
        <View style={styles.safetyText}><Micro color={palette.blue}>МЯГКИЙ ЧЕК-ИН ВКЛЮЧЁН</Micro><Text style={styles.safetyBody}>После встречи Люба спросит только о твоём самочувствии и не покажет ответ Саше.</Text></View>
      </View>

      <View style={styles.actions}>
        <Button label="Да, иду" icon="check" tone="lime" onPress={onConfirm} />
        <Button label="Предложить другое время" icon="calendar" tone="paper" onPress={onBack} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mark: { alignItems: 'center', paddingTop: 14 },
  heading: { alignItems: 'center', gap: 12, marginTop: 18 },
  lead: { color: palette.muted, textAlign: 'center', fontSize: 14, lineHeight: 20 },
  ticket: { marginTop: 24, padding: 18, borderRadius: radius.sheet, backgroundColor: palette.paper2, ...shadow },
  ticketHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  time: { marginTop: 5, color: palette.ink, fontFamily: font.display, fontSize: 46, lineHeight: 49, fontWeight: '900', letterSpacing: -2 },
  confirmed: { padding: 9, borderRadius: 12, backgroundColor: palette.lime, flexDirection: 'row', alignItems: 'center', gap: 5, transform: [{ rotate: '2deg' }] },
  dash: { marginVertical: 16, borderTopWidth: 1, borderStyle: 'dashed', borderColor: palette.muted },
  place: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  placeIcon: { width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.blue },
  placeText: { flex: 1 },
  placeName: { color: palette.ink, fontSize: 16, fontWeight: '900' },
  address: { marginTop: 4, color: palette.muted, fontSize: 11, lineHeight: 15 },
  map: { height: 94, marginTop: 15, overflow: 'hidden', borderRadius: 17, backgroundColor: palette.lilac },
  roadOne: { position: 'absolute', width: 260, height: 18, left: -20, top: 35, backgroundColor: palette.paper2, transform: [{ rotate: '-8deg' }] },
  roadTwo: { position: 'absolute', width: 18, height: 140, right: 80, top: -20, backgroundColor: palette.paper2, transform: [{ rotate: '19deg' }] },
  pin: { position: 'absolute', right: 70, top: 28, width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.love, ...shadow },
  safety: { marginTop: 14, padding: 14, borderRadius: 20, backgroundColor: '#E5E9FF', flexDirection: 'row', gap: 10 },
  safetyIcon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.paper2 },
  safetyText: { flex: 1, gap: 5 },
  safetyBody: { color: palette.ink, fontSize: 12, lineHeight: 17 },
  actions: { gap: 10, marginTop: 16 },
});
