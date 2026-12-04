export default function Price({ product, className = "" }) {
  const hasDiscount = product.sale_price < product.price;

  return (
    <span className={`text-[#719378] ${className}`}>
      {hasDiscount ? (
        <>
          <span className="line-through">{product.price}</span>
          {" - "}
          <span>{product.sale_price}</span>
        </>
      ) : (
        <span>{product.price}</span>
      )}
    </span>
  );
}