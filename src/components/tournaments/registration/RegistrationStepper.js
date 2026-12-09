import { LuCheck } from "react-icons/lu";

const steps = [
  { id: 1, label: "انتخاب تیم" },
  { id: 2, label: "بررسی بازیکنان" },
  { id: 3, label: "تأیید نهایی" },
];

function RegistrationStepper({ currentStep }) {
  return (
    <div className="flex min-w-0 items-start rounded-2xl border border-border bg-surface p-4 sm:p-6">
      {steps.map((step, index) => {
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;

        return (
          <div key={step.id} className="flex min-w-0 flex-1 items-start">
            <div
              aria-current={isActive ? "step" : undefined}
              className="flex min-w-0 flex-1 flex-col items-center gap-3 text-center"
            >
              <div
                className={`flex size-10 items-center justify-center rounded-full border text-sm font-bold transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : isCompleted
                      ? "border-success/30 bg-success/10 text-success"
                      : "border-border bg-surface-elevated text-muted"
                }`}
              >
                {isCompleted ? (
                  <LuCheck className="size-5" />
                ) : (
                  step.id.toLocaleString("fa-IR")
                )}
              </div>

              <span
                className={`text-xs font-medium sm:text-sm ${
                  isActive ? "text-primary" : "text-muted"
                }`}
              >
                {step.label}
              </span>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`mt-5 h-0.5 w-5 shrink-0 sm:w-12 ${
                  isCompleted ? "bg-success" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default RegistrationStepper;
