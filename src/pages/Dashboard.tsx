import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <h1 className="text-2xl font-bold mb-4">
          Sistema de Avaliação Física
        </h1>

        <button
          onClick={() => navigate("/cadastro")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Nova Avaliação
        </button>
      </div>
    </div>
  );
}