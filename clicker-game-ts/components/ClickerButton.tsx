import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GameContext } from '../context/GameContext';

const ClickerButton = () => {
  const { score, handleManualClick } = useContext(GameContext);

  return (
    <View style={styles.container}>
      <Text style={styles.scoreText}>Pontuação: {Math.floor(score)}</Text>
      <TouchableOpacity style={styles.button} onPress={handleManualClick}>
        <Text style={styles.buttonText}>Clique Aqui!</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 30,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#45a7c1',
  },
  button: {
    backgroundColor: '#f8c83a',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default ClickerButton;