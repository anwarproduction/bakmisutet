import Image from "next/image";

export default function ProductItem() {
  return (
    <div className="w-[20rem] h-[30rem] shadow-md rounded-md overflow-hidden">
      <div className="w-full h-[50%] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1526318896980-cf78c088247c?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Bakmi"
          className="object-cover w-full h-full cursor-pointer hover:scale-110 duration-300"
          width={1080}
          height={720}
        />
      </div>

      <div className="p-4 text-center">
        <h2 className="leading-tight text-[1.5rem] mb-4 text-[#215C3D] font-bold">Bakmi Spesial</h2>
        <p className="leading-relaxed">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis necessitatibus id quidem tenetur. Saepe, itaque illo. Reiciendis aspernatur et ipsam?</p>
      </div>
    </div>
  )
}
