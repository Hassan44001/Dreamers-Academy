import { SafeImage } from './SafeImage';

const PAYMENT_BANNER_SRC = './assets/aistudio/Screenshot_2026-12-21_112154_88cae2ae.png';

export function PaymentPartnersStrip() {
  return (
    <section
      aria-label="Accepted payment methods"
      className="bg-[#1B5BF1] text-white py-8 sm:py-10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
            Supported Payment Methods
          </h2>
          <p className="text-[13px] text-white/85">
            Visa, Mastercard, bKash, Nagad, Rocket, Upay, DBBL Nexus &amp; local banks
          </p>
        </div>

        <div className="overflow-x-auto">
          <SafeImage
            src={PAYMENT_BANNER_SRC}
            alt="Supported payment methods including Visa, Mastercard, American Express, UnionPay, DBBL Nexus, bKash, Nagad, Rocket, Upay, Tap, SureCash, mCash, MYCash, QCash, FastCash, Tap'n Pay, Citytouch, BRAC Bank, Bank Asia, Islami Bank, AB Bank, MTB, and iPay"
            fallbackLabel="Visa · Mastercard · bKash · Nagad · Rocket · Upay · Local Banks"
            className="w-full min-w-[760px] h-auto block mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
