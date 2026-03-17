import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {observer} from 'mobx-react-lite';
import {useNavigation} from '@react-navigation/native';
import {useStore} from '../../store';

const CounterScreen = observer(() => {
  const {counterStore} = useStore();
  const navigation = useNavigation<any>();

  console.log('CounterScreen rendered with count:', counterStore.count);

  return (
    <View style={styles.container}>
      {/* Counter display */}
      <View style={styles.counterCard}>
        <Text style={styles.label}>COUNTER</Text>
        <Text style={styles.count}>{counterStore.count}</Text>
      </View>

      {/* Action buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.decrementBtn]}
          onPress={counterStore.decrement}>
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.resetBtn]}
          onPress={counterStore.reset}>
          <Text style={[styles.buttonText, styles.resetText]}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.incrementBtn]}
          onPress={counterStore.increment}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Back */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    padding: 24,
  },
  counterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 60,
    alignItems: 'center',
    marginBottom: 40,
    elevation: 4,
    shadowColor: '#6C63FF',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7B8794',
    letterSpacing: 2,
    marginBottom: 8,
  },
  count: {
    fontSize: 64,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },
  button: {
    width: 64,
    height: 64,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  decrementBtn: {
    backgroundColor: '#FF6B6B',
    shadowColor: '#FF6B6B',
  },
  incrementBtn: {
    backgroundColor: '#6C63FF',
    shadowColor: '#6C63FF',
  },
  resetBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    width: 90,
  },
  buttonText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  resetText: {
    fontSize: 15,
    color: '#7B8794',
  },
  backButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#6C63FF',
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  backButtonText: {
    color: '#6C63FF',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CounterScreen;
