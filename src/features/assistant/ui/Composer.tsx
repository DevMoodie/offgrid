import { ArrowUp, Library, Mic, Square } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager, StyleSheet, TextInput, View } from 'react-native';

import { PressableScale, Text } from '@/components/ui';
import { fontFamily, lineHeightScale, monoFamily, radius, space, typography, useTheme } from '@/theme';

import { joinDictation } from '../dictation-core';
import { useDictation } from '../dictation';

type Props = {
  /** This conversation's answer is being written: the send button stops it. */
  busy: boolean;
  disabled?: boolean;
  /** Another conversation's answer is being written: typing works, sending waits. */
  blocked?: boolean;
  useLibrary: boolean;
  onToggleLibrary: (v: boolean) => void;
  /** `spoken`: the text came from dictation (a map answer is then also read aloud). */
  onSend: (text: string, spoken: boolean) => void;
  onStop: () => void;
};

export function Composer({ busy, disabled, blocked, useLibrary, onToggleLibrary, onSend, onStop }: Props) {
  const { t } = useTranslation('assistant');
  const { colors } = useTheme();
  const [text, setText] = useState('');
  const canSend = !!text.trim() && !busy && !blocked && !disabled;
  // What was typed when dictation started: the spoken text goes after it.
  const typed = useRef('');
  // Dictated since the last send (typing after it keeps the flag: the question was still spoken).
  const dictated = useRef(false);
  const dictation = useDictation((spoken) => {
    dictated.current = true;
    setText(joinDictation(typed.current, spoken));
  });

  const send = () => {
    if (!canSend) return;
    dictation.cancel();
    onSend(text.trim(), dictated.current);
    dictated.current = false;
    setText('');
  };

  const toggleDictation = () => {
    if (dictation.listening) return dictation.stop();
    typed.current = text;
    dictation.start().catch((e) => console.warn('[dictation] start failed', e));
  };

  // Typing while listening means the person took over: stop and keep their text.
  const edit = (value: string) => {
    dictation.cancel();
    setText(value);
  };

  return (
    <View style={[styles.box, { backgroundColor: colors.surfaceAlt, borderColor: colors.outline }]}>
      <TextInput
        value={text}
        onChangeText={edit}
        placeholder={
          dictation.listening ? t('dictation.listening') : useLibrary ? t('composer.placeholderLibrary') : t('composer.placeholder')
        }
        placeholderTextColor={colors.textSecondary}
        multiline
        editable={!disabled}
        submitBehavior="newline"
        accessibilityLabel={t('composer.placeholder')}
        style={[styles.input, { color: colors.text, fontFamily }]}
      />
      <View style={styles.toolbar}>
        <PressableScale
          haptic="selection"
          accessibilityRole="switch"
          accessibilityState={{ checked: useLibrary }}
          accessibilityLabel={t('composer.useLibrary')}
          accessibilityHint={useLibrary ? t('composer.useLibraryOn') : t('composer.useLibraryOff')}
          onPress={() => onToggleLibrary(!useLibrary)}
          style={[
            styles.toggle,
            useLibrary ? { backgroundColor: colors.ink, borderColor: colors.ink } : { backgroundColor: 'transparent', borderColor: colors.outline },
          ]}>
          <Library size={14} color={useLibrary ? colors.onInk : colors.text} strokeWidth={2.2} />
          <Text variant="caption" tint={useLibrary ? colors.onInk : colors.text} style={styles.toggleLabel}>
            {t('composer.useLibrary')}
          </Text>
        </PressableScale>
        <View style={styles.actions}>
          {dictation.available && !disabled ? (
            <PressableScale
              testID="composer-mic"
              haptic="selection"
              accessibilityRole="button"
              accessibilityLabel={dictation.listening ? t('dictation.stop') : t('dictation.start')}
              accessibilityHint={dictation.listening ? undefined : t('dictation.hint')}
              onPress={toggleDictation}
              pressedScale={0.9}
              style={styles.mic}>
              {dictation.listening ? (
                <View
                  pointerEvents="none"
                  style={[styles.halo, { backgroundColor: colors.accentSoft, transform: [{ scale: 1 + dictation.level * 0.45 }] }]}
                />
              ) : null}
              <View style={[styles.send, { backgroundColor: dictation.listening ? colors.accent : 'transparent' }]}>
                <Mic size={18} color={dictation.listening ? colors.onAccent : colors.text} strokeWidth={2.2} />
              </View>
            </PressableScale>
          ) : null}
          {busy ? (
            <PressableScale
              haptic="light"
              accessibilityRole="button"
              accessibilityLabel={t('composer.stop')}
              onPress={onStop}
              pressedScale={0.9}
              style={[styles.send, { backgroundColor: colors.ink }]}>
              <Square size={14} color={colors.onInk} fill={colors.onInk} />
            </PressableScale>
          ) : (
            <PressableScale
              haptic="light"
              accessibilityRole="button"
              accessibilityLabel={t('composer.send')}
              accessibilityState={{ disabled: !canSend }}
              onPress={send}
              pressedScale={0.9}
              style={[styles.send, { backgroundColor: canSend ? colors.accent : colors.surface }]}>
              <ArrowUp size={18} color={canSend ? colors.onAccent : colors.textTertiary} strokeWidth={2.5} />
            </PressableScale>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: 20,
    paddingTop: space.md,
    paddingHorizontal: space.md,
    paddingBottom: space.sm,
    gap: space.sm,
  },
  input: {
    fontSize: typography.body.fontSize,
    lineHeight: Math.round(22 * lineHeightScale),
    minHeight: Math.round(24 * lineHeightScale),
    maxHeight: 140,
    paddingHorizontal: space.xs,
    paddingVertical: 0,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
    textAlignVertical: 'top',
  },
  toolbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 32, paddingHorizontal: space.md, borderWidth: 1, borderRadius: radius.pill },
  toggleLabel: { fontFamily: monoFamily, fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  send: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  mic: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  halo: { position: 'absolute', width: 40, height: 40, borderRadius: 12 },
});
