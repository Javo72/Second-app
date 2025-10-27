import Image from "next/image";

export default function Home() {
  return (
   <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Proyecto Imagen</h1>
      <Image src="/logo-default-slim.png" alt="Logo del proyecto" width={150} height={150}/>
   </div>
  );
}
