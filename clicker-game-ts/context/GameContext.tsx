import React, { createContext, useState, useEffect, useRef, ReactNode, FC } from 'react';

interface IGameContext {
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  pointsPerClick: number;
  setPointsPerClick: React.Dispatch<React.SetStateAction<number>>;
  passiveIncome: number;
  setPassiveIncome: React.Dispatch<React.SetStateAction<number>>;
  handleManualClick: () => void;

  confettiTrigger: number;
  triggerConfetti: () => void;
}

export const GameContext = createContext<IGameContext>({} as IGameContext);

interface GameProviderProps {
  children: ReactNode;
}


export const GameProvider: FC<GameProviderProps> = ({ children }) => {
  const [score, setScore] = useState(0);
  const [pointsPerClick, setPointsPerClick] = useState(1);
  const [passiveIncome, setPassiveIncome] = useState(0);

  const [confettiTrigger, setConfettiTrigger] = useState(0);



  const passiveIncomeInterval = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {
    if (passiveIncomeInterval.current) {
      clearInterval(passiveIncomeInterval.current);
    }

    if (passiveIncome > 0) {
      passiveIncomeInterval.current = setInterval(() => {
        setScore(prevScore => prevScore + passiveIncome);
      }, 1000);
    }

    return () => {
      if (passiveIncomeInterval.current) {
        clearInterval(passiveIncomeInterval.current);
      }
    };
  }, [passiveIncome]);

  const handleManualClick = () => {
    setScore(score + pointsPerClick);
  };

  const triggerConfetti = () => {
    
    setConfettiTrigger(count => count + 1);
  };
  const contextValues: IGameContext = {
    score,
    setScore,
    pointsPerClick,
    setPointsPerClick,
    passiveIncome,
    setPassiveIncome,
    handleManualClick,
    confettiTrigger,
    triggerConfetti,
  };

  return (
    <GameContext.Provider value={contextValues}>
      {children}
    </GameContext.Provider>
  );
};