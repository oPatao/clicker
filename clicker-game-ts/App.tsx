import React, { useCallback, useContext, useRef } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';
import { GameProvider, GameContext } from './context/GameContext';
import ConfettiCannon from 'react-native-confetti-cannon';
import ClickerButton from './components/ClickerButton';
import Upgrade from './components/Upgrade';



interface UpgradeItem {
  id: number;
  title: string;
  cost: number;
  action: () => void;
}


const GameScreen = () => {
  const {
    score,
    setScore,
    pointsPerClick,
    setPointsPerClick,
    passiveIncome,
    setPassiveIncome,
    triggerConfetti,
    confettiTrigger,
  } = useContext(GameContext);

  const cannonRef = useRef<ConfettiCannon>(null);

  const upgrades: UpgradeItem[] = [
    {
      id: 1,
      title: 'Melhorar Clique (+1 por clique)',
      cost: 50 + pointsPerClick,
      action: () => {
        if (score >= 50) {
          setScore(score - 50);
          setPointsPerClick(pointsPerClick + 1);
          triggerConfetti();
        }
      },
    },
    {
      id: 2,
      title: 'Renda Passiva (+1 por seg)',
      cost: 200 + pointsPerClick,
      action: () => {
        if (score >= 200) {
          setScore(score - 200);
          setPassiveIncome(passiveIncome + 1);
          triggerConfetti();
        }
      },
    },
    {
      id: 3,
      title: 'Clique Poderoso (+10 por clique)',
      cost: 1000 + pointsPerClick,
      action: () => {
        if (score >= 1000) {
          setScore(score - 1000);
          setPointsPerClick(pointsPerClick + 10);
          triggerConfetti();
        }
      },
    },
  ];
/*  let [fontsLoaded] = useFonts({
  
    'Lobster': Lobster_400Regular,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; 
  }
*/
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
      {confettiTrigger > 0 && (
          <ConfettiCannon
            count={200} // Quantidade de confetes
            origin={{ x: -10, y: 0 }} // Posição de origem (canto superior esquerdo)
            autoStart={true}
            ref={cannonRef}
            // A key garante que o componente seja remontado e a animação reinicie
            key={confettiTrigger} 
            fadeOut={true}
          />
      )}
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <GameProvider>
      <GameScreen />
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d1e9f0',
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
    fontSize: 32,
    color: '#45a7c1',
    fontWeight: 'bold',
    marginBottom: 10,
  },
});