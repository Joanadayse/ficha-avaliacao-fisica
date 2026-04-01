import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAvaliacao } from "../context/AvaliacaoContext";
import Layout from "../components/Layout";


  export const perguntas = [
    "Algum médico já lhe disse que você possui problema cardíaco e deve fazer atividade física supervisionada?",
    "Você sente dor no peito quando pratica atividade física?",
    "No último mês, sentiu dor no peito mesmo sem estar praticando atividade física?",
    "Perda de equilíbrio ou consciência ?",
    "Problema ósseo ou articular que poderia piorar com a atividade fisica ( coluna, joelho, quadril, ombro, etc) ?",
    "Uso de medicação para pressão ou coração?",
    "Outro motivo para não praticar atividade física?",
  ];

export default function Anamnese() {
  const navigate = useNavigate();
  const { avaliacao, setAvaliacao } = useAvaliacao();

const [respostas, setRespostas] = useState({
  q1: null,
  q2: null,
  q3: null,
  q4: null,
  q5: null,
  q6: null,
  q7: null,
});

const [step, setStep] = useState(0);
const [selected, setSelected] = useState<"sim" | "nao" | null>(null);



  function handleChange(pergunta: string, valor: boolean) {
    setRespostas((prev) => ({
      ...prev,
      [pergunta]: valor,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setAvaliacao({
      ...avaliacao,
      anamnese: respostas,
    });

    if (!avaliacao.nome) {
  navigate("/cadastro");
}

    // próxima etapa futuramente
    navigate("/medidas");
  }



  const isLast = step === perguntas.length - 1;
  return (
<Layout step={1}>
  <div className="max-w-2xl mx-auto p-6 text-center">
    
    <h1 className="text-xl font-bold mb-6">
  Anamnese {avaliacao?.nome ? `- ${avaliacao.nome}` : ""}
</h1>

    <form onSubmit={handleSubmit}>
      <div className="mb-8">

        <p className="mb-6 text-lg">
          {perguntas[step]}
        </p>

        <div className="flex justify-center gap-4">

  {/* SIM */}
  <button
    type="button"
    onClick={() => {
      setSelected("sim");
      handleChange(`q${step + 1}`, true);

      setTimeout(() => {
        if (!isLast) {
          setStep(step + 1);
          setSelected(null);
        }
      }, 200);
    }}
    className={`
      px-6 py-2 rounded-lg border transition-all duration-200
      ${
        selected === "sim"
          ? "bg-[#013c54] text-white border-[#013c54]"
          : "border-white/30 hover:bg-white/10 hover:border-white"
      }
    `}
  >
    Sim
  </button>

  {/* NÃO */}
  <button
    type="button"
    onClick={() => {
      setSelected("nao");
      handleChange(`q${step + 1}`, false);

      setTimeout(() => {
        if (!isLast) {
          setStep(step + 1);
          setSelected(null);
        }
      }, 200);
    }}
    className={`
      px-6 py-2 rounded-lg border transition-all duration-200
      ${
        selected === "nao"
          ? "bg-[#013c54] text-white border-[#013c54]"
          : "border-white/30 hover:bg-white/10 hover:border-white"
      }
    `}
  >
    Não
  </button>

</div>
      </div>

      {/* Quando terminar */}
{isLast && (
  <div className="flex justify-center mt-6">
    <button className="bg-[#013c54] border border-white/30 px-6 py-2 rounded-lg 
      hover:bg-[#02506d] hover:border-white transition-all duration-200">
      Salvar e continuar
    </button>
  </div>
)}

    </form>
  </div>
</Layout>
  );
}