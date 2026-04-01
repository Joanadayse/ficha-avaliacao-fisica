type StepperProps = {
  currentStep: number;
};

const steps = [
  "Cadastro",
  "Anamnese",
  "Medidas",
  "Dobras",
  "Resultados",
];

export default function Stepper({ currentStep }: StepperProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      {steps.map((step, index) => {
        const isActive = index <= currentStep;

        return (
          <div key={step} className="flex-1 flex items-center">
            <div className="flex flex-col items-center w-full">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
              >
                {index + 1}
              </div>

              <span className="text-xs mt-1 text-center">{step}</span>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 ${
                  index < currentStep ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}