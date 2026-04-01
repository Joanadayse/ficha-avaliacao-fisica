import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAvaliacao } from "../context/AvaliacaoContext";
import Layout from "../components/Layout";

export default function Dobras() {
  const navigate = useNavigate();
  const { avaliacao, setAvaliacao } = useAvaliacao();

const [dobras, setDobras] = useState({
  tricipital: "",
  subescapular: "",
  axilarMedia: "",
  peitoral: "",
  bicipital: "",
  suprailiaca: "",
  abdominal: "",
  coxa: "",
});

function formatLabel(label: string) {
  return label
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (l) => l.toUpperCase());
}

  function handleChange(e: any) {
    let value = e.target.value;

    // 🔥 aceita só número e vírgula
    value = value.replace(/[^0-9,]/g, "");

    setDobras({
      ...dobras,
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
      dobras: Object.fromEntries(
        Object.entries(dobras).map(([k, v]) => [k, parseNumero(v)])
      ),
    });

    navigate("/ficha");
  }

  return (
    <Layout step={3}>
      <div className="flex justify-center items-center min-h-[70vh]">

        <div className="w-full max-w-md">

          {/* TÍTULO */}
          <h1 className="text-xl font-bold mb-6 text-center">
            Dobras Cutâneas {avaliacao?.nome ? `de ${avaliacao.nome}` : ""}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">

            {Object.keys(dobras).map((campo) => (
              <div key={campo}>
                <label className="block mb-1">
  {formatLabel(campo)}
</label>

                <input
                  name={campo}
                  type="text"
                  inputMode="decimal"
                  placeholder={`Digite ${campo}`}
                  value={(dobras as any)[campo]}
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

            {/* BOTÃO */}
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
                Ver Resultados
              </button>
            </div>

          </form>

        </div>

      </div>
    </Layout>
  );
}