import { useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { api } from './src/api';
import { palette } from './src/theme';
import type { IntentId } from './src/types';
import { ChatScreen } from './src/screens/ChatScreen';
import { DateScreen } from './src/screens/DateScreen';
import { FeedbackScreen } from './src/screens/FeedbackScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { IntentScreen } from './src/screens/IntentScreen';
import { InterviewScreen } from './src/screens/InterviewScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ProtocolScreen } from './src/screens/ProtocolScreen';
import { SummaryScreen } from './src/screens/SummaryScreen';

type Stage = 'intent' | 'interview' | 'summary' | 'feed' | 'profile' | 'protocol' | 'chat' | 'date' | 'feedback';

export default function App() {
  const [stage, setStage] = useState<Stage>('intent');
  const [previous, setPrevious] = useState<Stage>('feed');
  const opacity = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  const go = (next: Stage) => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 110, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: -8, duration: 110, useNativeDriver: true }),
    ]).start(() => {
      setStage(next);
      translateY.setValue(10);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start();
    });
  };

  // The prototype stays usable without the local API; sync resumes on the next action.
  const sync = (operation: () => Promise<unknown>, next?: Stage) => {
    void operation().catch(() => undefined);
    if (next) go(next);
  };

  const openProfile = (from: Stage) => {
    setPrevious(from);
    go('profile');
  };

  const screen = {
    intent: <IntentScreen onContinue={(intent: IntentId) => sync(() => api.setIntent(intent), 'interview')} />,
    interview: <InterviewScreen onBack={() => go('intent')} onAnswer={({ questionId, answer }) => sync(() => api.answer(questionId, answer))} onComplete={() => go('summary')} />,
    summary: <SummaryScreen onBack={() => go('interview')} onConfirm={() => sync(() => api.confirmSummary().then(() => api.recommendation()), 'feed')} />,
    feed: <HomeScreen onInterest={() => sync(() => api.showInterest(), 'protocol')} onOpenProfile={() => openProfile('feed')} />,
    profile: <ProfileScreen onBack={() => go(previous)} onInterest={() => sync(() => api.showInterest(), 'protocol')} />,
    protocol: <ProtocolScreen onBack={() => go('feed')} onProfile={() => openProfile('protocol')} onConsent={() => sync(() => api.shareConsent(), 'chat')} />,
    chat: <ChatScreen onBack={() => go('protocol')} onProfile={() => openProfile('chat')} onDate={() => sync(() => api.proposeDate(), 'date')} />,
    date: <DateScreen onBack={() => go('chat')} onConfirm={() => sync(() => api.confirmDate(), 'feedback')} />,
    feedback: <FeedbackScreen onSave={(rating, safety) => sync(() => api.feedback(rating, safety), 'feed')} onSkip={() => go('feed')} />,
  }[stage];

  return (
    <View style={styles.viewport}>
      <StatusBar style="dark" />
      <Animated.View style={[styles.app, { opacity, transform: [{ translateY }] }]}>{screen}</Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  viewport: { flex: 1, alignItems: 'center', backgroundColor: Platform.OS === 'web' ? '#DDD4BC' : palette.paper },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    overflow: 'hidden',
    backgroundColor: palette.paper,
    ...Platform.select({ web: { boxShadow: '0 24px 80px rgba(40,31,10,.20)' }, default: {} }),
  },
});
