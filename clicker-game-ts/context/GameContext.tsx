import React, { createContext, useState, useEffect, useRef, ReactNode, FC } from 'react';

// 1. Definindo os tipos para o valor do Contexto
interface IGameContext {
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  pointsPerClick: number;
  setPointsPerClick: React.Dispatch<React.SetStateAction<number>>;
  passiveIncome: number;
  setPassiveIncome: React.Dispatch<React.SetStateAction<number>>;
  handleManualClick: () => void;
}

// 2. Criando o Contexto com um valor padrão (pode ser null ou um objeto mock)
// O "as IGameContext" é um type assertion para informar ao TypeScript o tipo esperado
export const GameContext = createContext<IGameContext>({} as IGameContext);

// 3. Definindo o tipo para as props do Provedor
interface GameProviderProps {
  children: ReactNode;
}

// 4. Criando o Provedor do Contexto
export const GameProvider: FC<GameProviderProps> = ({ children }) => {
  // useState: Os tipos são inferidos automaticamente pelo valor inicial (number)
  const [score, setScore] = useState(0);
  const [pointsPerClick, setPointsPerClick] = useState(1);
  const [passiveIncome, setPassiveIncome] = useState(0);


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

  const contextValues: IGameContext = {
    score,
    setScore,
    pointsPerClick,
    setPointsPerClick,
    passiveIncome,
    setPassiveIncome,
    handleManualClick,
  };

  return (
    <GameContext.Provider value={contextValues}>
      {children}
    </GameContext.Provider>
  );
};