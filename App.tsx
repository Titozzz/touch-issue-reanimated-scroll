import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

const tabs = ['Tab 1', 'Tab 2', 'Tab 3', 'Tab 4', 'Tab 5', 'Tab 6', 'Tab 7'];

export default function App() {
  const [foo, setFoo] = useState(false);
  useEffect(() => {
    setFoo(true);
  }, []);

  const animatedHeaderStyle = useAnimatedStyle(() => {
    return {
      height: 70,
      width: withTiming(foo ? 100 : 0, { duration: 1000 }),
    };
  });

  return (
    <View style={styles.container}>
      <View style={{ height: 70, backgroundColor: 'red' }}>
        <Animated.ScrollView horizontal style={{ height: 70 }} contentContainerStyle={{
          gap: 16,
          alignItems: 'center',
          flexDirection: 'row',
        }}>
            <Animated.View
              style={[
                {
                  width: 108,
                  backgroundColor: 'green',
                  position: 'absolute',
                  height: 66,
                },
                animatedHeaderStyle,
              ]}
            />
            {tabs.map((tab, index) => (
              <TouchableOpacity
                key={index}
                style={{ width: 100, height: 50, backgroundColor: 'blue' }}
                onPress={() => {
                  Alert.alert('Tab pressed', index.toString());
                }}
              />
            ))}
        </Animated.ScrollView>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
