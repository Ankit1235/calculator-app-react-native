import React, { createContext, ReactNode, useContext, useState } from 'react';

type ArthmaticCalContextTypes = {
    equation: string,
    solution: string
    setEquation: React.Dispatch<React.SetStateAction<string>>;
    setSolution: React.Dispatch<React.SetStateAction<string>>;
    isSolutionAsked  : boolean,
    setIsSolutionAsked : React.Dispatch<React.SetStateAction<boolean>>
    isThemeDark : boolean,
    setIsThemeDark : React.Dispatch<React.SetStateAction<boolean>>
}


type ArthmaticCalProviderProps = {
    children: ReactNode 
}

export const ArithmeticCalContext = createContext<ArthmaticCalContextTypes | undefined>(undefined);
export const ArthmaticCalProvider = ({ children }: ArthmaticCalProviderProps) => {

    const [equation, setEquation] = useState('');
    const [solution, setSolution] = useState('');
    const [isSolutionAsked, setIsSolutionAsked] = useState(false);
    const [isThemeDark, setIsThemeDark] = useState(false);


    return (
        <ArithmeticCalContext.Provider 
        value={{ equation, 
        setEquation, 
        solution, 
        setSolution, 
        isSolutionAsked, 
        setIsSolutionAsked,
        isThemeDark,
        setIsThemeDark
        
        }}>
            {children}
        </ArithmeticCalContext.Provider>
    )
}

export const useArithmeticCal = () => {
  const context = useContext(ArithmeticCalContext);
  if (!context) {
    throw new Error('useArithmeticCal must be used within an ArthmaticCalProvider');
  }
  return context;
};
