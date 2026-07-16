import { StyleSheet, Text, View } from 'react-native';

import { font, palette, radius, shadow } from '../theme';
import { Icon, type IconName } from '../components/Icon';
import { BottomNav, Button, DisplayTitle, Header, Micro, Screen } from '../components/Primitives';

const log: Array<{ icon: IconName; title: string; text: string; tone: string }> = [
  { icon: 'check', title: 'НАМЕРЕНИЕ СОВПАЛО', text: 'Оба сейчас ищете отношения, а не неопределённый сценарий.', tone: palette.lime },
  { icon: 'boundary', title: 'ГРАНИЦЫ ПРОВЕРЕНЫ', text: 'Темп общения и формат первой встречи комфортны обеим сторонам.', tone: palette.lilac },
  { icon: 'talk', title: 'НУЖНО УТОЧНИТЬ', text: 'Как каждый относится к возможному переезду в течение года.', tone: palette.love },
];

export function ProtocolScreen({ onBack, onConsent, onProfile }: { onBack: () => void; onConsent: () => void; onProfile: () => void }) {
  return (
    <Screen scroll>
      <Header onBack={onBack} micro="ПРОТОКОЛ КОНТАКТА" actionIcon="eye" actionLabel="Что будет передано" />
      <View style={styles.heading}>
        <Micro color={palette.love}>АГЕНТЫ СВЕРИЛИ НАМЕРЕНИЯ</Micro>
        <DisplayTitle>ЛЮБА МОЖЕТ СДЕЛАТЬ ПЕРВЫЙ ШАГ</DisplayTitle>
        <Text style={styles.lead}>Пока люди не переписываются, их менеджеры проверяют только разрешённые выводы.</Text>
      </View>

      <View style={styles.bridge}>
        <View style={[styles.agent, styles.agentBlue]}><Icon name="manager" color="#FFFFFF" /><Text style={styles.agentTextLight}>ТВОЯ ЛЮБА</Text></View>
        <View style={styles.line}><View style={styles.pulse} /><Icon name="arrow" size={18} /></View>
        <View style={[styles.agent, styles.agentLove]}><Icon name="manager" /><Text style={styles.agentText}>ЛЮБА САШИ</Text></View>
      </View>

      <View style={styles.log}>
        {log.map((item) => (
          <View key={item.title} style={styles.logItem}>
            <View style={[styles.logIcon, { backgroundColor: item.tone }]}><Icon name={item.icon} size={19} /></View>
            <View style={styles.logText}><Micro>{item.title}</Micro><Text style={styles.logBody}>{item.text}</Text></View>
          </View>
        ))}
      </View>

      <View style={styles.permission}>
        <View style={styles.permissionHead}><Icon name="shield" color="#FFFFFF" /><Text style={styles.permissionTitle}>РАЗРЕШИТЬ ЛЮБЕ ПЕРЕДАТЬ</Text></View>
        <View style={styles.fields}>
          <View style={styles.field}><Micro color="#BAC8FF">ЦЕЛЬ</Micro><Text style={styles.fieldValue}>ПАРА</Text></View>
          <View style={styles.field}><Micro color="#BAC8FF">ТЕМП</Micro><Text style={styles.fieldValue}>БЕЗ ГОНКИ</Text></View>
          <View style={styles.field}><Micro color="#BAC8FF">ВОПРОС</Micro><Text style={styles.fieldValue}>ПЕРЕЕЗД</Text></View>
        </View>
        <Text style={styles.permissionNote}>Сырые ответы теста, дата рождения и личные заметки не передаются.</Text>
        <Button label="Да, можно познакомить" icon="check" tone="lime" onPress={onConsent} />
      </View>
      <BottomNav active="manager" onProfile={onProfile} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: 12, paddingTop: 14 },
  lead: { color: palette.muted, fontSize: 14, lineHeight: 20 },
  bridge: { marginTop: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  agent: { width: 102, height: 102, borderRadius: 31, alignItems: 'center', justifyContent: 'center', gap: 8, ...shadow },
  agentBlue: { backgroundColor: palette.blue, transform: [{ rotate: '-3deg' }] },
  agentLove: { backgroundColor: palette.love, transform: [{ rotate: '3deg' }] },
  agentText: { color: palette.ink, fontFamily: font.mono, fontSize: 9, fontWeight: '900' },
  agentTextLight: { color: '#FFFFFF', fontFamily: font.mono, fontSize: 9, fontWeight: '900' },
  line: { width: 78, height: 32, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', borderTopWidth: 2, borderTopColor: palette.ink },
  pulse: { width: 8, height: 8, marginRight: 5, borderRadius: 4, backgroundColor: palette.lime, borderWidth: 1, borderColor: palette.ink },
  log: { gap: 8, marginTop: 21 },
  logItem: { padding: 12, borderRadius: 19, backgroundColor: palette.paper2, flexDirection: 'row', alignItems: 'center', gap: 11 },
  logIcon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  logText: { flex: 1, gap: 4 },
  logBody: { color: palette.ink, fontSize: 12, lineHeight: 17 },
  permission: { gap: 14, marginTop: 16, padding: 17, borderRadius: radius.sheet, backgroundColor: palette.blue, ...shadow },
  permissionHead: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  permissionTitle: { color: '#FFFFFF', fontFamily: font.display, fontSize: 18, fontWeight: '900' },
  fields: { flexDirection: 'row', gap: 7 },
  field: { flex: 1, minHeight: 62, padding: 9, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.12)', justifyContent: 'space-between' },
  fieldValue: { color: '#FFFFFF', fontFamily: font.mono, fontSize: 11, fontWeight: '900' },
  permissionNote: { color: '#D9E0FF', fontSize: 11, lineHeight: 15 },
});
