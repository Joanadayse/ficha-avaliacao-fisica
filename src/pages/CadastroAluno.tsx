import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAvaliacao } from "../context/AvaliacaoContext";
import Layout from "../components/Layout";

export default function CadastroAluno() {
  const navigate = useNavigate();
  const { setAvaliacao } = useAvaliacao();

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [sexo, setSexo] = useState<"M" | "F">("M");

  // 🔥 valida número com vírgula
  function handleNumero(value: string) {
    return value.replace(/[^0-9,]/g, "");
  }

  function handleNome(value: string) {
  // permite apenas letras (maiúsculas/minúsculas), espaços e acentos
  return value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
}

function parseNumero(valor: string) {
  if (!valor) return 0;
  const num = Number(valor.replace(",", "."));
  return isNaN(num) ? 0 : num;
}

function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const pesoNum = parseNumero(peso);
  const alturaNum = parseNumero(altura);

  // arredonda peso para 1 casa decimal
  const pesoArredondado = Number(pesoNum.toFixed(1));

const alturaMetros = alturaNum > 10 ? alturaNum / 100 : alturaNum;



  setAvaliacao((prev: any) => ({
    ...prev,
    nome,
    idade: Number(idade),
    peso: pesoArredondado,
    altura:  alturaMetros,
    sexo,
  }));

  navigate("/anamnese");
}



  return (
    <Layout step={0}>
      <div className="flex justify-center items-center min-h-[60vh]">
        
        <form onSubmit={handleSubmit} className="w-full max-w-md">

          <h1 className="text-2xl font-bold mb-8 text-center">
            Cadastro do Aluno
          </h1>

          {/* NOME */}
          <div className="mb-6">
            <label className="block mb-1 font-medium">Nome</label>
            <input
              type="text"
              className="w-full border-b border-white/30 bg-transparent p-2 text-white placeholder-white/50 focus:outline-none focus:border-white transition"
              value={nome}
             onChange={(e) => setNome(handleNome(e.target.value))}
              required
            />
          </div>

          {/* IDADE */}
          <div className="mb-6">
            <label className="block mb-1 font-medium">Idade</label>
            <input
              type="number"
              className="w-full border-b border-white/30 bg-transparent p-2 text-white focus:outline-none focus:border-white transition"
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
  <label className="block mb-2 font-medium">Sexo</label>

  <div className="flex gap-4">
    <button
      type="button"
      onClick={() => setSexo("M")}
      className={`px-4 py-2 rounded-lg border ${
        sexo === "M"
          ? "bg-[#013c54] text-white"
          : "border-white/30 text-white"
      }`}
    >
      Masculino
    </button>

    <button
      type="button"
      onClick={() => setSexo("F")}
      className={`px-4 py-2 rounded-lg border ${
        sexo === "F"
          ? "bg-[#013c54] text-white"
          : "border-white/30 text-white"
      }`}
    >
      Feminino
    </button>
  </div>
</div>

          {/* PESO */}
          <div className="mb-6">
            <label className="block mb-1 font-medium">Peso (kg)</label>
            <input
              type="text"
              inputMode="decimal"
              placeholder="Ex: 70,5"
              className="w-full border-b border-white/30 bg-transparent p-2 text-white placeholder-white/50 focus:outline-none focus:border-white transition"
              value={peso}
              onChange={(e) => setPeso(handleNumero(e.target.value))}
              required
            />
          </div>

          {/* ALTURA */}
          <div className="mb-8">
            <label className="block mb-1 font-medium">Altura (m)</label>
            <input
              type="text"
              inputMode="decimal"
              placeholder="Ex: 1,70"
              className="w-full border-b border-white/30 bg-transparent p-2 text-white placeholder-white/50 focus:outline-none focus:border-white transition"
              value={altura}
              onChange={(e) => setAltura(handleNumero(e.target.value))}
              required
            />
          </div>

          {/* BOTÃO */}
          <button className="w-full bg-[#013c54] border border-white/30 text-white p-2 rounded-lg hover:bg-[#02506d] transition">
            Continuar
          </button>

        </form>
      </div>
    </Layout>
  );
}