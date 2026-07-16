import type { PropsWithChildren, ReactNode } from 'react';
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import { font, palette, radius, shadow, space } from '../theme';
import { Icon, type IconName } from './Icon';

export function Screen({ children, scroll = false, contentStyle }: PropsWithChildren<{ scroll?: boolean; contentStyle?: StyleProp<ViewStyle> }>) {
  const content = <View style={[styles.screenContent, contentStyle]}>{children}</View>;
  return (
    <SafeAreaView style={styles.safeArea}>
      {scroll ? <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>{content}</ScrollView> : content}
    </SafeAreaView>
  );
}

export function Wordmark() {
  return <Text style={styles.wordmark}>LOVE <Text style={styles.wordmarkLove}>OS</Text>_</Text>;
}

export function LoveMark({ size = 44 }: { size?: number }) {
  return (
    <View style={[styles.mark, { width: size, height: size, borderRadius: size * 0.27 }]}>
      <Icon name="heart" size={size * 0.64} />
      <View style={[styles.cursor, { width: size * 0.2, height: size * 0.2, borderRadius: size * 0.05, right: size * 0.16, bottom: size * 0.15 }]}>
        <View style={styles.cursorLine} />
      </View>
    </View>
  );
}

export function IconButton({ icon, onPress, label }: { icon: IconName; onPress?: () => void; label: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
      <Icon name={icon} />
    </Pressable>
  );
}

export function Header({ onBack, micro, actionIcon = 'sliders', onAction, actionLabel = 'Настройки', center }: { onBack?: () => void; micro?: string; actionIcon?: IconName; onAction?: () => void; actionLabel?: string; center?: ReactNode }) {
  return (
    <View style={styles.header}>
      {onBack ? <IconButton icon="back" onPress={onBack} label="Назад" /> : <Wordmark />}
      {center ?? (micro ? <Text style={styles.headerMicro}>{micro}</Text> : <View />)}
      <IconButton icon={actionIcon} onPress={onAction} label={actionLabel} />
    </View>
  );
}

export function DisplayTitle({ children, center = false }: PropsWithChildren<{ center?: boolean }>) {
  return <Text style={[styles.displayTitle, center && styles.textCenter]}>{children}</Text>;
}

export function Micro({ children, color = palette.muted }: PropsWithChildren<{ color?: string }>) {
  return <Text style={[styles.micro, { color }]}>{children}</Text>;
}

export function Button({ label, icon, tone = 'ink', onPress, disabled = false, compact = false }: { label: string; icon?: IconName; tone?: 'ink' | 'love' | 'blue' | 'lime' | 'paper'; onPress: () => void; disabled?: boolean; compact?: boolean }) {
  const colors = {
    ink: [palette.ink, palette.paper],
    love: [palette.love, palette.ink],
    blue: [palette.blue, '#FFFFFF'],
    lime: [palette.lime, palette.ink],
    paper: [palette.paper2, palette.ink],
  }[tone];
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, compact && styles.buttonCompact, { backgroundColor: colors[0] }, disabled && styles.disabled, pressed && !disabled && styles.pressed]}>
      <Text style={[styles.buttonLabel, { color: colors[1] }]}>{label}</Text>
      {icon ? <Icon name={icon} color={colors[1]} size={20} /> : null}
    </Pressable>
  );
}

export function Tag({ children, tone = 'lilac' }: PropsWithChildren<{ tone?: 'lilac' | 'lime' | 'love' | 'paper' }>) {
  const backgroundColor = { lilac: palette.lilac, lime: palette.lime, love: palette.love, paper: palette.paper2 }[tone];
  return <View style={[styles.tag, { backgroundColor }]}><Text style={styles.tagText}>{children}</Text></View>;
}

export function PortraitArt({ tall = false }: { tall?: boolean }) {
  return (
    <View style={[styles.portrait, tall && styles.portraitTall]}>
      <View style={styles.portraitCircle} />
      <Text style={styles.portraitName}>САША</Text>
      <View style={styles.person}>
        <View style={styles.hair} />
        <View style={styles.head} />
        <View style={styles.body} />
      </View>
      <View style={styles.photoBadge}><Micro color={palette.ink}>ФОТО ПОДТВЕРЖДЕНО</Micro></View>
      <View pointerEvents="none" style={styles.imageOutline} />
    </View>
  );
}

export function BottomNav({ active, onProfile }: { active: 'feed' | 'manager' | 'talk' | 'profile'; onProfile?: () => void }) {
  const items: Array<{ id: typeof active; icon: IconName; label: string; onPress?: () => void }> = [
    { id: 'feed', icon: 'heart', label: 'Сводка' },
    { id: 'manager', icon: 'manager', label: 'Люба' },
    { id: 'talk', icon: 'talk', label: 'Чат' },
    { id: 'profile', icon: 'profile', label: 'Профиль', onPress: onProfile },
  ];
  return (
    <View style={styles.bottomNav}>
      {items.map((item) => (
        <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={item.label} onPress={item.onPress} style={({ pressed }) => [styles.navItem, active === item.id && styles.navItemActive, pressed && styles.pressed]}>
          <Icon name={item.icon} color={active === item.id ? palette.paper : palette.ink} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: palette.paper },
  screenContent: { flex: 1, paddingHorizontal: 18, paddingBottom: 20, backgroundColor: palette.paper },
  scrollContent: { flexGrow: 1, backgroundColor: palette.paper },
  wordmark: { color: palette.ink, fontFamily: font.display, fontSize: 20, fontWeight: '900', letterSpacing: -1 },
  wordmarkLove: { color: palette.love },
  mark: { alignItems: 'center', justifyContent: 'center', backgroundColor: palette.love, ...shadow },
  cursor: { position: 'absolute', alignItems: 'center', justifyContent: 'center', backgroundColor: palette.paper },
  cursorLine: { width: '58%', height: 2, borderRadius: 1, backgroundColor: palette.ink },
  header: { minHeight: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  headerMicro: { flex: 1, color: palette.muted, textAlign: 'center', fontFamily: font.mono, fontSize: 9, letterSpacing: 0.6 },
  iconButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: palette.paper2, ...shadow },
  displayTitle: { color: palette.ink, fontFamily: font.display, fontSize: 38, lineHeight: 37, fontWeight: '900', letterSpacing: -2.1, textTransform: 'uppercase' },
  textCenter: { textAlign: 'center' },
  micro: { fontFamily: font.mono, fontSize: 10, lineHeight: 14, fontWeight: '700', letterSpacing: 0.55, textTransform: 'uppercase' },
  button: { minHeight: 52, paddingLeft: 20, paddingRight: 18, borderRadius: radius.button, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, ...shadow },
  buttonCompact: { minHeight: 44, paddingHorizontal: 15, borderRadius: 13 },
  buttonLabel: { fontSize: 15, fontWeight: '800', letterSpacing: -0.2 },
  disabled: { opacity: 0.42 },
  pressed: { transform: [{ scale: 0.96 }] },
  tag: { alignSelf: 'flex-start', minHeight: 30, justifyContent: 'center', paddingHorizontal: 9, borderRadius: radius.tag },
  tagText: { color: palette.ink, fontFamily: font.mono, fontSize: 10, fontWeight: '700' },
  portrait: { height: 292, position: 'relative', overflow: 'hidden', backgroundColor: palette.lilac },
  portraitTall: { height: 360 },
  portraitCircle: { position: 'absolute', width: 290, height: 290, borderWidth: 56, borderColor: palette.love, borderRadius: 145, left: 56, top: -38 },
  portraitName: { position: 'absolute', left: 15, bottom: -13, color: palette.ink, fontFamily: font.display, fontSize: 82, lineHeight: 90, fontWeight: '900', letterSpacing: -8 },
  person: { position: 'absolute', right: 18, bottom: 0, width: 164, height: 230, zIndex: 1 },
  hair: { position: 'absolute', zIndex: 2, top: 6, left: 38, width: 96, height: 52, borderRadius: 30, backgroundColor: palette.ink, transform: [{ rotate: '-5deg' }] },
  head: { position: 'absolute', zIndex: 1, top: 15, left: 45, width: 82, height: 94, borderRadius: 40, backgroundColor: '#CB7A54' },
  body: { position: 'absolute', left: 7, bottom: -12, width: 154, height: 143, borderTopLeftRadius: 70, borderTopRightRadius: 70, backgroundColor: palette.blue },
  photoBadge: { position: 'absolute', zIndex: 3, top: 15, left: 15, paddingVertical: 7, paddingHorizontal: 9, borderRadius: 9, backgroundColor: palette.lime, ...shadow },
  imageOutline: { ...StyleSheet.absoluteFillObject, borderWidth: 1, borderColor: 'rgba(0,0,0,0.10)' },
  bottomNav: { height: 62, padding: 7, marginTop: 16, borderRadius: 23, backgroundColor: palette.paper2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', ...shadow },
  navItem: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 16 },
  navItemActive: { backgroundColor: palette.ink },
});
