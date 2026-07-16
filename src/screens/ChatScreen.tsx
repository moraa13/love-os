import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, shadow } from '../theme';
import { Icon } from '../components/Icon';
import { BottomNav, Button, Header, Micro, Screen } from '../components/Primitives';

export function ChatScreen({ onBack, onDate, onProfile }: { onBack: () => void; onDate: () => void; onProfile: () => void }) {
  return (
    <Screen scroll>
      <Header onBack={onBack} center={<View style={styles.person}><Text style={styles.personName}>Саша, 29</Text><View style={styles.online}><View style={styles.onlineDot} /><Micro>СЕЙЧАС ЗДЕСЬ</Micro></View></View>} actionIcon="profile" onAction={onProfile} actionLabel="Профиль Саши" />

      <View style={styles.agreement}>
        <Icon name="check" size={20} />
        <View style={styles.agreementText}><Micro>ОБА РАЗРЕШИЛИ КОНТАКТ</Micro><Text style={styles.agreementBody}>Люба передала цель, темп и один открытый вопрос.</Text></View>
      </View>

      <View style={styles.chat}>
        <View style={styles.day}><Micro>СЕГОДНЯ · 19:42</Micro></View>
        <View style={styles.theirBubble}><Text style={styles.bubbleText}>Привет! Люба сказала, что мы оба за кофе без собеседования 😄</Text></View>
        <View style={styles.myBubble}><Text style={styles.myText}>Да, это уже звучит как хороший старт. Как насчёт завтра?</Text></View>
        <View style={styles.theirBubble}><Text style={styles.bubbleText}>Давай. После 19:00, где-нибудь в центре?</Text></View>

        <View style={styles.managerHint}>
          <View style={styles.hintIcon}><Icon name="manager" color="#FFFFFF" size={19} /></View>
          <View style={styles.hintText}><Micro color={palette.blue}>ЛЮБА ПРЕДЛАГАЕТ</Micro><Text style={styles.hintBody}>Зафиксировать короткую встречу: 45 минут, людное место, каждый добирается самостоятельно.</Text></View>
        </View>

        <View style={styles.myBubble}><Text style={styles.myText}>20:00 в «Салюте» на Страстном? Можно сначала на 45 минут.</Text></View>
        <View style={styles.theirBubble}><Text style={styles.bubbleText}>Мне подходит. Да, иду ✦</Text></View>
      </View>

      <View style={styles.dateCard}>
        <View style={styles.dateIcon}><Icon name="calendar" /></View>
        <View style={styles.dateText}><Micro>ВСТРЕЧА СОГЛАСОВАНА В ЧАТЕ</Micro><Text style={styles.dateValue}>ЗАВТРА · 20:00 · САЛЮТ</Text></View>
      </View>
      <Button label="Подтвердить встречу" icon="arrow" tone="blue" onPress={onDate} />
      <BottomNav active="talk" onProfile={onProfile} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  person: { alignItems: 'center', gap: 3 },
  personName: { color: palette.ink, fontSize: 15, fontWeight: '900' },
  online: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.lime, borderWidth: 1, borderColor: palette.ink },
  agreement: { marginTop: 10, padding: 13, borderRadius: 18, backgroundColor: palette.lime, flexDirection: 'row', alignItems: 'center', gap: 10 },
  agreementText: { flex: 1, gap: 3 },
  agreementBody: { color: palette.ink, fontSize: 11, lineHeight: 15 },
  chat: { gap: 10, marginTop: 18 },
  day: { alignItems: 'center', marginVertical: 3 },
  theirBubble: { alignSelf: 'flex-start', maxWidth: '84%', padding: 13, borderRadius: 18, borderBottomLeftRadius: 5, backgroundColor: palette.paper2, ...shadow },
  myBubble: { alignSelf: 'flex-end', maxWidth: '84%', padding: 13, borderRadius: 18, borderBottomRightRadius: 5, backgroundColor: palette.blue },
  bubbleText: { color: palette.ink, fontSize: 13, lineHeight: 19 },
  myText: { color: '#FFFFFF', fontSize: 13, lineHeight: 19, fontWeight: '600' },
  managerHint: { marginVertical: 4, padding: 13, borderRadius: 20, borderWidth: 1, borderColor: '#BAC8FF', backgroundColor: '#E5E9FF', flexDirection: 'row', gap: 10 },
  hintIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.blue },
  hintText: { flex: 1, gap: 5 },
  hintBody: { color: palette.ink, fontSize: 12, lineHeight: 17 },
  dateCard: { marginVertical: 16, padding: 13, borderRadius: radius.card, backgroundColor: palette.lilac, flexDirection: 'row', alignItems: 'center', gap: 11 },
  dateIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.paper2 },
  dateText: { flex: 1, gap: 5 },
  dateValue: { color: palette.ink, fontSize: 13, fontWeight: '900' },
});
