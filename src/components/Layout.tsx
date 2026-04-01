import Stepper from "./Stepper";
import logo from "/logo.png";

type LayoutProps = {
  children: React.ReactNode;
  step?: number;
};

export default function Layout({ children, step = -1 }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#013c54] text-white relative overflow-hidden">

      {/* 🔥 Marca d'água */}
      <img
        src={logo}
        alt="logo"
        className="
          absolute 
          right-[-80px] 
          bottom-[-80px] 
          w-[500px] 
          opacity-10 
          pointer-events-none
          select-none
        "
      />

      {/* Header */}
      <header className="relative z-10 p-3 flex items-center justify-center gap-3">
        
        <h1 className="text-2xl font-bold">
          Avaliação Física
        </h1>
      </header>

      {/* Stepper separado */}
      {step >= 0 && (
        <div className="relative z-10 max-w-3xl mx-auto px-6 mt-2">
          <Stepper currentStep={step} />
        </div>
      )}

      {/* Conteúdo */}
      <main className="relative z-10 p-6">
        <div className="max-w-3xl mx-auto">
          <div className="p-4">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}