import GraficoComposicao from "../components/GraficoComposicao";
import { useAvaliacao } from "../context/AvaliacaoContext";
import { perguntas } from "./Anamnese";
import marca from "../assets/marca.png";

export default function FichaFinal() {
  const { avaliacao } = useAvaliacao();

  function calcularBF(dobras: any, idade: number, sexo: "M" | "F") {
    const soma =
      (dobras.tricipital || 0) +
      (dobras.subescapular || 0) +
      (dobras.axilarMedia || 0) +
      (dobras.peitoral || 0) +
      (dobras.suprailiaca || 0) +
      (dobras.abdominal || 0) +
      (dobras.coxa || 0);

    let densidade = 0;

    if (sexo === "M") {
      densidade =
        1.112 -
        0.00043499 * soma +
        0.00000055 * soma * soma -
        0.00028826 * idade;
    } else {
      densidade =
        1.097 -
        0.00046971 * soma +
        0.00000056 * soma * soma -
        0.00012828 * idade;
    }

    const bf = 495 / densidade - 450;
    return bf;
  }

  function calcularComposicao(peso: number, bf: number) {
    const massaGorda = (peso * bf) / 100;
    const massaMagra = peso - massaGorda;
    return { massaGorda, massaMagra };
  }

  function classificarIMC(imc: number) {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    return "Obesidade";
  }

  function classificarBF(bf: number) {
    if (bf < 10) return "Muito baixo";
    if (bf < 20) return "Saudável";
    if (bf < 25) return "Acima do ideal";
    return "Elevado";
  }



  function calcularPesoIdeal(altura: number) {
    return 22 * altura * altura;
  }

  function calcularObjetivoPeso(peso: number, pesoIdeal: number) {
    const diferenca = peso - pesoIdeal;
    if (diferenca > 0) {
      return { tipo: "perder", valor: diferenca };
    } else {
      return { tipo: "ganhar", valor: Math.abs(diferenca) };
    }
  }

  const peso = Number(avaliacao.peso) || 0;
  const altura = Number(avaliacao.altura) || 0;

  const imc: number | null =
    peso > 0 && altura > 0 ? peso / (altura * altura) : null;

  const bf = calcularBF(
    avaliacao.dobras || {},
    avaliacao.idade || 0,
    avaliacao.sexo as "M" | "F"
  );
  const { massaGorda, massaMagra } = calcularComposicao(peso, bf);

  const bfAlvo = 18;

  // Peso ideal por BF alvo
  const pesoIdealBF = massaMagra / (1 - bfAlvo / 100);
  const pesoIdealBFFormatado = Number(pesoIdealBF.toFixed(1));
  const objetivoBF = calcularObjetivoPeso(peso, pesoIdealBFFormatado);

  // Peso ideal por IMC 22
  const pesoIdealIMC = calcularPesoIdeal(altura);
  const pesoIdealIMCFormatado = Number(pesoIdealIMC.toFixed(1));
  const perdaIdeal = peso > pesoIdealIMC ? peso - pesoIdealIMC : 0;
  const perdaIdealFormatada = Number(perdaIdeal.toFixed(1));

  const classificacaoIMC = imc ? classificarIMC(imc) : "-";
  const classificacaoBF = classificarBF(bf);

  const gruposMedidas = {
  Tronco: ["cintura","abdomen", "quadril", "peito", "ombro"],
  "Membros Superiores": ["bracoDireito", "bracoEsquerdo"],
  "Membros Inferiores": [
    "coxaDireita",
    "coxaEsquerda",
    "panturrilhaDireita",
    "panturrilhaEsquerda",
  ],
};

function formatLabel(label: string) {
  return label
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (l) => l.toUpperCase());
}
const dobras = avaliacao.dobras || {};

const medidas = avaliacao.medidas || {};

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white text-black">
      {/* 📌 DADOS DO ALUNO */}
      <div className="border-b pb-4 mb-6">
        <h1 className="text-3xl font-bold text-center">
          Ficha de Avaliação Física
        </h1>
        <p className="text-center text-sm mt-2">
          Avaliação corporal e acompanhamento físico
        </p>
      </div>

      <div className="mb-6 border p-4 rounded-xl">
        <p><strong>Nome:</strong> {avaliacao.nome}</p>
        <p><strong>Idade:</strong> {avaliacao.idade}</p>
        <p><strong>Altura:</strong> {avaliacao.altura} m</p>
        <p><strong>Peso:</strong> {peso} kg</p>
        <p><strong>Sexo:</strong> {avaliacao.sexo === "M" ? "Masculino" : "Feminino"}</p>
      </div>

      {/* 📊 RESULTADOS */}
      <div className={`mb-6 border p-4 rounded-xl bg-[#f0f6f8]`}>
        <h2 className="font-bold mb-4">Resultados</h2>

        <div className="grid grid-cols-2 gap-3">
          <p><strong>IMC:</strong> {imc !== null ? imc.toFixed(2) : "-"}</p>
          <p><strong>Classificação IMC:</strong> {imc !== null ? classificacaoIMC : "-"}</p>
          <p><strong>BF:</strong> {bf.toFixed(2)}%</p>
          <p><strong>Classificação BF:</strong> {classificacaoBF}</p>
          <p><strong>Massa Magra:</strong> {massaMagra.toFixed(2)} kg</p>
          <p><strong>Massa Gorda:</strong> {massaGorda.toFixed(2)} kg</p>
        </div>

        {/* Cards comparativos */}
        <div className="grid grid-cols-2 gap-4 mt-6">

          <div className="p-4 rounded-lg bg-[#f0f6f8] text-center border border-[#013c54]">
  <h3 className="font-bold text-[#013c54]">Peso Ideal (BF alvo 18%)</h3>
  <p className="text-lg font-semibold">{pesoIdealBFFormatado} kg</p>
  <p className="text-sm text-gray-600">
    {objetivoBF.tipo === "perder"
      ? `Redução de gordura (${objetivoBF.valor.toFixed(1)} kg)`
      : `Ganho de massa (${objetivoBF.valor.toFixed(1)} kg)`}
  </p>
</div>

          <div className="p-4 rounded-lg bg-[#013c54]  text-[#f0f6f8] text-center ">
            <h3 className="font-bold " >Peso Ideal (IMC 22)</h3>
            <p>{pesoIdealIMCFormatado} kg</p>
            <p className="text-sm">
              {perdaIdealFormatada > 0
                ? `Perda ideal: ${perdaIdealFormatada} kg`
                : "Nenhuma perda necessária"}
            </p>
          </div>


        </div>
      </div>

      {/* 📌 ANAMNESE */}
      <div className="mb-6 border p-4 rounded-xl">
        <h2 className="font-bold mb-4">Anamnese</h2>
        {avaliacao.anamnese &&
          perguntas.map((pergunta, index) => {
            const key = `q${index + 1}`;
            return (
              <p key={key} className="mb-2">
                <strong>{pergunta}</strong><br />
                {avaliacao.anamnese[key] ? "Sim" : "Não"}
              </p>
            );
          })}
      </div>

      {/* 📊 COMPOSIÇÃO */}
      <div className="mb-6 border p-4 rounded-xl">
        <h2 className="font-bold mb-2">Composição Corporal</h2>
        <GraficoComposicao
          massaGorda={massaGorda}
          massaMagra={massaMagra}
          bf={bf}
        />
      </div>

      <div className="mb-6 border p-4 rounded-xl">
  <h2 className="font-bold mb-4">Perímetros</h2>

  {Object.entries(gruposMedidas).map(([grupo, campos]) => (
    <div key={grupo} className="mb-4">
      <h3 className="font-semibold mb-2">{grupo}</h3>

      <div className="grid grid-cols-2 gap-2">
        {campos.map((campo) => (
          <p key={campo}>
            <strong>{formatLabel(campo)}:</strong>{" "}
            {medidas[campo] !== undefined
  ? `${medidas[campo]} cm`
  : "-"}
          </p>
        ))}
      </div>
    </div>
  ))}
</div>

<div className="mb-6 border p-4 rounded-xl">
  <h2 className="font-bold mb-4">Dobras Cutâneas</h2>

  <div className="grid grid-cols-2 gap-2">
    {Object.entries(dobras).map(([key, value]) => (
<p key={key}>
  <strong>{formatLabel(key)}:</strong> {value as string | undefined ?? "-"}
</p>
    ))}
  </div>
</div>

<div className="mt-10 text-center text-sm text-gray-500">
  <p> Team Larissa Renata</p>
   <img
        src={marca}
        alt="logo"
        className="
          absolute 
          right-[100px] 
          bottom-[-170px] 
          w-[500px] 
          opacity-10 
          pointer-events-none
          select-none
        "
      />

</div>

      {/* 🖨️ EXPORTAR */}
      <button
        onClick={() => window.print()}
        className="print:hidden w-full bg-[#013c54] text-white p-2 rounded-lg mt-6"
      >
        Exportar PDF
      </button>
    </div>
  );
}