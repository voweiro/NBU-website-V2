import { CreditCard, ExternalLink } from "lucide-react";

export default function FeePaymentNotice() {
  return (
    <aside
      aria-label="Fee payment instructions"
      className="mb-10 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 sm:p-8"
    >
      <div className="flex items-start gap-4">
        <CreditCard
          aria-hidden="true"
          className="mt-1 h-7 w-7 shrink-0 text-[#073b78]"
        />
        <div className="min-w-0">
          <h3 className="text-xl font-black text-[#073b78] sm:text-2xl">
            All fees must be paid through the university portals
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
            Log in to the appropriate university portal and pay your fees using
            the available payment gateways: <strong>Global Pay</strong> or{" "}
            <strong>Paystack</strong>. This applies to tuition and all other
            fees and charges.
          </p>
          {/* <p className="mt-4 rounded-xl border border-green-200 bg-white px-4 py-3 text-sm font-semibold leading-6 text-green-800 sm:text-base">
            Paystack is recommended because it has a lower transaction fee.
          </p> */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="https://application.nbu.edu.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#073b78] px-5 py-3 text-center text-sm font-bold text-white hover:bg-blue-900"
            >
              Application Portal{" "}
              <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="https://mynbu.nbu.edu.ng/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-300 bg-white px-5 py-3 text-center text-sm font-bold text-[#073b78] hover:bg-blue-100"
            >
              Student Portal{" "}
              <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
