// src/context/AvaliacaoContext.tsx
import { createContext, useContext, useState } from "react";





type Medidas = {
  cintura?: number;
  quadril?: number;
  peito?: number;
  ombro?: number;
};

type Dobras = {
  triceps?: number;
  abdominal?: number;
  coxa?: number;
  subescapular?: number;
  axilarMedia?: number;
  suprailiaca?: number;
};

type Avaliacao = {
  nome?: string;
  idade?: number;
  peso?: number;
  altura?: number;
  anamnese?: any;
  medidas?: Medidas;
  dobras?: Dobras;
  sexo?: "M" | "F";
};

const AvaliacaoContext = createContext<any>(null);

export function AvaliacaoProvider({ children }: any) {
  const [avaliacao, setAvaliacao] = useState<Avaliacao>({});

  return (
    <AvaliacaoContext.Provider value={{ avaliacao, setAvaliacao }}>
      {children}
    </AvaliacaoContext.Provider>
  );
}

export function useAvaliacao() {
  return useContext(AvaliacaoContext);
}