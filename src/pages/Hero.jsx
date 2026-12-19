import Craftsman from "../Components/Craftsman";
import AsciiField from "../Components/AsciiField";

function Hero() {
  return (
    <section className="relative isolate min-h-svh w-full overflow-hidden bg-black">
      <AsciiField
        colors={["#4d5fff", "#8a96ff", "#e4e7ff"]}
        characters=" .:-+x*#%@"
        cell={11}
        wander
        className="z-[1]"
      />
      <div className="relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-7 pt-[3em] pb-10 select-none">
        <h3>
          I am{" "}
          <span className="font-emerland text-3xl text-yellow-200">
            Johny Joji
          </span>{" "}
          a{" "}
        </h3>
        <h1 className="m-0 -mt-9 w-full max-w-[min(96vw,72rem)] p-0">
          <Craftsman
            text="Digital Craftsman"
            subtitle="Computer Science Engineer"
            className="aspect-4/1 w-full"
          />
        </h1>
      </div>
    </section>
  );
}

export default Hero;
