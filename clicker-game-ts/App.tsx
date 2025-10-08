import React, { useContext } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';
import { GameProvider, GameContext } from './context/GameContext';
import ClickerButton from './components/ClickerButton';
import Upgrade from './components/Upgrade';

// Definindo o tipo para um objeto de upgrade
interface UpgradeItem {
  id: number;
  title: string;
  cost: number;
  action: () => void;
}

// Componente para a lógica do jogo que precisa de acesso ao contexto
const GameScreen = () => {
  const {
    score,
    setScore,
    pointsPerClick,
    setPointsPerClick,
    passiveIncome,
    setPassiveIncome,
  } = useContext(GameContext);

  const upgrades: UpgradeItem[] = [
    {
      id: 1,
      title: 'Melhorar Clique (+1 por clique)',
      cost: 50,
      action: () => {
        if (score >= 50) {
          setScore(score - 50);
          setPointsPerClick(pointsPerClick + 1);
        }
      },
    },
    {
      id: 2,
      title: 'Renda Passiva (+1 por seg)',
      cost: 200,
      action: () => {
        if (score >= 200) {
          setScore(score - 200);
          setPassiveIncome(passiveIncome + 1);
        }
      },
    },
    {
      id: 3,
      title: 'Clique Poderoso (+10 por clique)',
      cost: 1000,
      action: () => {
        if (score >= 1000) {
          setScore(score - 1000);
          setPointsPerClick(pointsPerClick + 10);
        }
      },
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ClickerButton />
        <View style={styles.upgradesContainer}>
          <Text style={styles.upgradesTitle}>Melhorias</Text>
          {upgrades.map(upgrade => (
            <Upgrade
              key={upgrade.id}
              title={upgrade.title}
              cost={upgrade.cost}
              onPurchase={upgrade.action}
              disabled={score < upgrade.cost}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Componente App principal
export default function App() {
  return (
    // Envolvemos toda a aplicação com o GameProvider
    <GameProvider>
      <GameScreen />
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  scrollContent: {
    alignItems: 'center',
    paddingTop: 50,
  },
  upgradesContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  upgradesTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});