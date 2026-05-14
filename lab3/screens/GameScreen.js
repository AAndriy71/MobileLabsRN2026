import { useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import {
  GestureHandlerRootView,
  TapGestureHandler,
  LongPressGestureHandler,
  PanGestureHandler,
  PinchGestureHandler,
  FlingGestureHandler,
  Directions,
  State,
} from 'react-native-gesture-handler';
import { useGame } from '../context/GameContext';

export function GameScreen() {
  const { score, addScore, updateChallenge, darkMode } = useGame();
  const [bonus, setBonus] = useState('');
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const lastOffset = useRef({ x: 0, y: 0 });

  const showBonus = (text) => {
    setBonus(text);
    setTimeout(() => setBonus(''), 1000);
  };

  // Single tap
  const doubleTapRef = useRef(null);
  const onSingleTap = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      addScore(1, 'tap');
      updateChallenge('taps');
      showBonus('+1');
    }
  };

  // Double tap
  const onDoubleTap = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      addScore(2, 'double');
      updateChallenge('doubleTaps');
      showBonus('+2 ✌️');
    }
  };

  // Long press
  const onLongPress = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      addScore(5, 'long');
      updateChallenge('longPress');
      showBonus('+5 💪');
    }
  };

  // Pan
  const onPan = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      translateX.setValue(lastOffset.current.x + nativeEvent.translationX);
      translateY.setValue(lastOffset.current.y + nativeEvent.translationY);
    }
    if (nativeEvent.state === State.END) {
      lastOffset.current = {
        x: lastOffset.current.x + nativeEvent.translationX,
        y: lastOffset.current.y + nativeEvent.translationY,
      };
      updateChallenge('pan');
    }
  };

  // Fling right
  const onFlingRight = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      const pts = Math.floor(Math.random() * 10) + 1;
      addScore(pts, 'fling');
      updateChallenge('flingRight');
      showBonus(`+${pts} 👉`);
    }
  };

  // Fling left
  const onFlingLeft = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      const pts = Math.floor(Math.random() * 10) + 1;
      addScore(pts, 'fling');
      updateChallenge('flingLeft');
      showBonus(`+${pts} 👈`);
    }
  };

  // Pinch
  const baseScale = useRef(new Animated.Value(1)).current;
  const pinchScale = useRef(new Animated.Value(1)).current;
  const combinedScale = Animated.multiply(baseScale, pinchScale);
  const onPinch = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) {
      pinchScale.setValue(nativeEvent.scale);
    }
    if (nativeEvent.state === State.END) {
      baseScale.setValue(nativeEvent.scale);
      pinchScale.setValue(1);
      addScore(3, 'pinch');
      updateChallenge('pinch');
      showBonus('+3 🤏');
    }
  };

  const bg = darkMode ? '#1a1a2e' : '#f0f4ff';
  const textColor = darkMode ? '#fff' : '#000';

  return (
    <GestureHandlerRootView style={[styles.container, { backgroundColor: bg }]}>
      <Text style={[styles.scoreLabel, { color: textColor }]}>SCORE</Text>
      <Text style={[styles.score, { color: '#007AFF' }]}>{score}</Text>

      {bonus ? <Text style={styles.bonus}>{bonus}</Text> : null}

      <View style={styles.hints}>
        {['Tap: +1', 'Double-tap: +2', 'Long-press: +5', 'Swipe: +1-10', 'Pinch: +3'].map((h) => (
          <Text key={h} style={[styles.hint, { color: darkMode ? '#aaa' : '#666' }]}>• {h}</Text>
        ))}
      </View>

      <FlingGestureHandler direction={Directions.RIGHT} onHandlerStateChange={onFlingRight}>
        <FlingGestureHandler direction={Directions.LEFT} onHandlerStateChange={onFlingLeft}>
          <PinchGestureHandler onHandlerStateChange={onPinch}>
            <Animated.View>
              <PanGestureHandler onHandlerStateChange={onPan}>
                <Animated.View style={{ transform: [{ translateX }, { translateY }] }}>
                  <LongPressGestureHandler minDurationMs={3000} onHandlerStateChange={onLongPress}>
                    <Animated.View>
                      <TapGestureHandler waitFor={doubleTapRef} onHandlerStateChange={onSingleTap}>
                        <Animated.View>
                          <TapGestureHandler ref={doubleTapRef} numberOfTaps={2} onHandlerStateChange={onDoubleTap}>
                            <Animated.View style={[
                              styles.clicker,
                              { transform: [{ scale: combinedScale }] }
                            ]}>
                              <Text style={styles.clickerText}>TAP ME</Text>
                            </Animated.View>
                          </TapGestureHandler>
                        </Animated.View>
                      </TapGestureHandler>
                    </Animated.View>
                  </LongPressGestureHandler>
                </Animated.View>
              </PanGestureHandler>
            </Animated.View>
          </PinchGestureHandler>
        </FlingGestureHandler>
      </FlingGestureHandler>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 40 },
  scoreLabel: { fontSize: 14, fontWeight: '600', letterSpacing: 4, marginBottom: 4 },
  score: { fontSize: 72, fontWeight: 'bold', marginBottom: 8 },
  bonus: {
    fontSize: 28, fontWeight: 'bold', color: '#FF9500',
    position: 'absolute', top: 120,
  },
  hints: { marginBottom: 40 },
  hint: { fontSize: 13, marginVertical: 2 },
  clicker: {
    width: 140, height: 140, borderRadius: 70,
    backgroundColor: '#007AFF', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#007AFF', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 10,
  },
  clickerText: { color: '#fff', fontWeight: 'bold', fontSize: 16, letterSpacing: 2 },
});
