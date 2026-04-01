import { PieChart, Pie, Tooltip } from "recharts";

type Props = {
  massaGorda: number;
  massaMagra: number;
  bf: number;
};

export default function GraficoComposicao({
  massaGorda,
  massaMagra,
  bf,
}: Props) {
  function getStatus(bf: number) {
    if (bf < 10) return "Baixo";
    if (bf < 20) return "Saudável";
    if (bf < 25) return "Atenção";
    return "Elevado";
  }

  const status = getStatus(bf);

  const massaMagraFormatada = Number(massaMagra.toFixed(1));
  const massaGordaFormatada = Number(massaGorda.toFixed(1));

  const data = [
    {
      name: "Massa Magra",
      value: massaMagraFormatada,
      fill: "#013c54", // azul petróleo
    },
    {
      name: "Massa Gorda",
      value: massaGordaFormatada,
      fill: "#02506d", // azul secundário
    },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* 🔥 STATUS VISUAL */}
      <div className="mb-4 text-center">
        <p className="text-lg font-bold text-[#013c54]">{status}</p>
        <p className="text-sm text-gray-600">BF: {bf.toFixed(2)}%</p>
      </div>

      {/* 🔥 GRÁFICO */}
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
          isAnimationActive
        />
        <Tooltip />
      </PieChart>

      {/* 🔥 LEGENDA */}
      <div className="mt-4 text-sm">
        <p className="text-[#013c54] font-semibold">
          Massa magra: {massaMagraFormatada} kg
        </p>
        <p className="text-[#02506d] font-semibold">
          Massa gorda: {massaGordaFormatada} kg
        </p>
      </div>
    </div>
  );
}