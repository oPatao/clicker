import React, { FC } from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

interface UpgradeProps {
  title: string;
  cost: number;
  onPurchase: () => void;
  disabled: boolean;
}

const Upgrade: FC<UpgradeProps> = ({ title, cost, onPurchase, disabled }) => {
  return (
    <TouchableOpacity
      style={[styles.upgradeButton, disabled && styles.disabledButton]}
      onPress={onPurchase}
      disabled={disabled}
    >
      <Text style={styles.upgradeText}>{title}</Text>
      <Text style={styles.costText}>Custo: {cost}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  upgradeButton: {
    backgroundColor: '#fada7e',
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
    width: '80%',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#bae6f3',
  },
  upgradeText: {
    color: '#5d3c32',
    fontSize: 18,
    fontWeight: 'bold',
  },
  costText: {
    color: '#5d3c32',
    fontSize: 14,
  },
});

export default Upgrade;