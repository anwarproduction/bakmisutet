import ProductItem from "../ProductItem";

export default function OurMenu() {
  return (
    <section className="max-w-[1480px] mx-auto mb-32 text-[#1E1E1E] animate-show-fade-in">
      <h2 className="text-center text-4xl lg:text-5xl text-gray-900 mb-14 leading-tight">Menu Kami</h2>

      <div className="mt-4 flex flex-wrap items-center gap-8 justify-center">
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
      </div>
    </section>
  )
}
