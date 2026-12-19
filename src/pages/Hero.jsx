import Craftsman from "../Components/Craftsman";
import AsciiField from "../Components/AsciiField";

function Hero() {
  return (
    <section className="relative isolate min-h-svh w-full overflow-hidden bg-black">
      <AsciiField
        colors={[ "#4d5fff", "#8a96ff", "#e4e7ff" ]}
        characters=" .:-+x*#%@"
        cell={11}
        wander
        className="z-[1]"
      />
      <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-7 pt-[3em] pb-10 select-none">
        <h1 className="m-0 -mt-9 w-full max-w-[960px] text-5xl md:text-6xl font-bold leading-tight">
          <Craftsman text="Digital Craftsman" subtitle="Computer Science Engineer" className="aspect-4/1 w-full" />
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-white/50 font-quicklime">Computer Science Engineer</p>
        <h3 className="text-2xl md:text-3xl font-semibold text-yellow-200 mt-6">I am Johny Joji</h3>
      </div>
    </section>
  );
}

export default Hero;
