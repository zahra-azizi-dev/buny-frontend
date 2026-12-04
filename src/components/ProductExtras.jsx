
import { Package, Clock } from "lucide-react";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
  FaCcApplePay,
  FaCcStripe,
} from "react-icons/fa6";

const payments = [
  FaCcMastercard,
  FaCcApplePay,
  FaCcVisa,
  FaCcAmex,
  FaCcPaypal,
  FaCcStripe,
];

export default function ProductExtras() {
  return (
    <div className="mt-6 sm:mt-8">
      <div className="rounded-2xl sm:rounded-3xl bg-gray-100 px-4 py-6 sm:px-6 sm:py-8 text-center">
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-7">
          {payments.map((Icon, i) => (
            <Icon
              key={i}
              className="text-3xl sm:text-4xl text-gray-700"
            />
          ))}
        </div>

        <p className="mt-4 text-sm sm:text-base tracking-wide">
          Guaranteed Checkout
        </p>
      </div>

      <div className="mt-5 sm:mt-6 space-y-4 border-b border-gray-200 pb-5 sm:pb-6 text-sm sm:text-base text-gray-600">
        <div className="flex items-start gap-3">
          <Package size={22} className="shrink-0 sm:w-6 sm:h-6" />
          <p>
            Free worldwide shipping on all orders over $100
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Clock size={22} className="shrink-0 sm:w-6 sm:h-6" />
          <p>
            Delivers in: 3-7 Working Days{" "}
            <a href="#" className="text-black underline">
              Shipping &amp; Return
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
