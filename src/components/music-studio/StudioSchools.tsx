import berklee from "@/assets/partners/berklee.png.asset.json";
import arjaus from "@/assets/schools/arjaus.svg.asset.json";
import monterrey from "@/assets/schools/tec-monterrey.svg.asset.json";
import hkbu from "@/assets/schools/hkbu.svg.asset.json";
import trinity from "@/assets/schools/trinity-college.svg.asset.json";

const schools = [
  { name: "Berklee College of Music", src: berklee.url, className: "h-7 sm:h-9 brightness-0 invert" },
  { name: "Arjaus", src: arjaus.url, className: "h-[22px] sm:h-7" },
  { name: "Tecnológico de Monterrey", src: monterrey.url, className: "h-9 sm:h-11" },
  { name: "Hong Kong Baptist University", src: hkbu.url, className: "h-8 sm:h-10 brightness-0 invert" },
  { name: "Trinity College, Hartford", src: trinity.url, className: "h-7 sm:h-8" },
];

export const StudioSchools = () => (
  <section className="studio-schools bg-black px-5 text-white sm:px-8" aria-labelledby="studio-schools-heading">
    <style>{`
      .music-studio main > section.studio-schools { padding-top: 2.25rem; padding-bottom: 3.5rem; }
    `}</style>
    <h2 id="studio-schools-heading" className="px-5 text-center text-lg font-bold text-white sm:text-xl">
      Our team comes from
    </h2>
    <div className="mx-auto mt-8 grid max-w-md grid-cols-3 items-center justify-items-center gap-x-5 gap-y-7 md:mt-10 md:flex md:max-w-[1280px] md:flex-wrap md:justify-center md:gap-x-10 md:gap-y-8 xl:flex-nowrap xl:gap-x-14">
      {schools.map((school) => (
        <img
          key={school.name}
          src={school.src}
          alt={school.name}
          className={`w-auto max-w-full shrink-0 object-contain opacity-70 md:max-w-none transition-opacity duration-300 hover:opacity-100 ${school.className}`}
        />
      ))}
      <span className="shrink-0 whitespace-nowrap text-xs font-medium text-white/70 sm:text-sm">and others</span>
    </div>
  </section>
);
