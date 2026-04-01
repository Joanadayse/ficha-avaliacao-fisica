import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAvaliacao } from "../context/AvaliacaoContext";
import Layout from "../components/Layout";


export default function Medidas() {
  const navigate = useNavigate();
  const { avaliacao, setAvaliacao } = useAvaliacao();

const [medidas, setMedidas] = useState({
  // tronco
  cintura: "",
   abdomen: "",
  quadril: "",
  peito: "",
  ombro: "",

  // superiores
  bracoDireito: "",
  bracoEsquerdo: "",

  // inferiores
  coxaDireita: "",
  coxaEsquerda: "",
  panturrilhaDireita: "",
  panturrilhaEsquerda: "",
});


const grupos = {
  Tronco: ["cintura","abdomen", "quadril", "peito", "ombro"],
  "Membros Superiores": ["bracoDireito", "bracoEsquerdo"],
  "Membros Inferiores": [
    "coxaDireita",
    "coxaEsquerda",
    "panturrilhaDireita",
    "panturrilhaEsquerda",
  ],
};




   function handleChange(e: any) {
  let value = e.target.value;

  // permite só números e vírgula
  value = value.replace(/[^0-9,]/g, "");

  setMedidas({
    ...medidas,
    [e.target.name]: value,
  });
}

function parseNumero(valor: string) {
  return Number(valor.replace(",", "."));
}

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

   setAvaliacao({
  ...avaliacao,
medidas: Object.fromEntries(
  Object.entries(medidas).map(([k, v]) => [k, parseNumero(v)])
),
});

    navigate("/dobras");
  }




  return (
<Layout step={2}>
  <div className="flex justify-center items-center min-h-[70vh]">
    
    <div className="w-full max-w-md">

    <h1 className="text-xl font-bold mb-6 text-center">
  Medidas de Circunfêrencia {avaliacao?.nome ? `de ${avaliacao.nome}` : ""}
</h1>

      <form onSubmit={handleSubmit} className="space-y-6">

       {Object.entries(grupos).map(([grupo, campos]) => (
  <div key={grupo}>
    
    <h2 className="font-semibold mb-3 mt-6">
      {grupo}
    </h2>

    <div className="space-y-4">
      {campos.map((campo) => (
        <div key={campo}>
          <label className="block mb-1 capitalize">
            {campo.replace(/([A-Z])/g, " $1")}
          </label>

          <input
            name={campo}
            type="text"
            inputMode="decimal"
            placeholder={`Digite ${campo}`}
            value={(medidas as any)[campo]}
            onChange={handleChange}
            className="
              w-full 
              bg-transparent 
              border-b border-white/30 
              p-2 
              text-white
              placeholder-white/50
              focus:outline-none 
              focus:border-white
              transition
            "
          />
        </div>
      ))}
    </div>

  </div>
))}

        {/* BOTÃO PADRONIZADO */}
        <div className="flex justify-center pt-4">
          <button className="
            bg-[#013c54] 
            border border-white/30 
            px-6 py-2 
            rounded-lg 
            hover:bg-[#02506d] 
            hover:border-white 
            transition-all duration-200
          ">
            Continuar
          </button>
        </div>

      </form>

    </div>

  </div>
</Layout>
  );
}