
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaPinterestP,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
  FaCcApplePay,
  FaCcStripe,
} from "react-icons/fa6";

export default function ProductMeta({ sku, categories, brands, tags }) {
  return (
    <div className="mt-5 sm:mt-6 space-y-2 text-sm sm:text-base text-gray-600">
      <p className="break-words">
        SKU: <span className="text-black">{sku}</span>
      </p>

      <p className="break-words">
        Categories:{" "}
        {categories.map((item, i) => (
          <span className="text-black" key={item.name}>
            {item.name}
            {i !== categories.length - 1 && ", "}
          </span>
        ))}
      </p>

      <p className="break-words">
        Tags:{" "}
        {tags.map((item, i) => (
          <span className="text-black" key={item}>
            {item}
            {i !== tags.length - 1 && ", "}
          </span>
        ))}
      </p>

      <p className="break-words">
        Brand:{" "}
        {brands.map((item, i) => (
          <span className="text-black" key={item.name}>
            {item.name}
            {i !== brands.length - 1 && ", "}
          </span>
        ))}
      </p>

      <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
        <span className="text-gray-600">Share:</span>

        <div className="flex items-center gap-4 text-[#719378] text-base sm:text-lg">
          <FaFacebookF className="cursor-pointer" />
          <FaXTwitter className="cursor-pointer" />
          <FaLinkedinIn className="cursor-pointer" />
          <FaPinterestP className="cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
