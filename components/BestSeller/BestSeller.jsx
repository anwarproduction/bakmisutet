import ProductItem from "../ProductItem";

export default function BestSeller() {
  return (
    <section className="max-w-[1080px] mx-auto px-2 mb-32">
      <h2 className="text-center text-4xl lg:text-5xl text-gray-900 mb-8 leading-tight">Best Seller</h2>

      <div className="mt-4 flex flex-wrap items-center gap-8 justify-center">
        <ProductItem />
        <ProductItem />
        <ProductItem />
      </div>
    </section>
  )
}
