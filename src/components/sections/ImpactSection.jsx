import { AssetImage } from "@/components/ui/AssetImage";
import { CountUp } from "@/components/ui/CountUp";
import { useInView } from "@/hooks/useInView";

const stats = [
  { value: 500, suffix: "+", label: "Children Empowered" },
  { value: 100, suffix: "+", label: "Families Supported" },
  { value: 50, suffix: "+", label: "Community Initiatives" },
  { value: 25, suffix: "+", label: "Dedicated Volunteers" },
];

export function ImpactSection() {
  const [ref, inView] = useInView(0.35);

  return (
    <div ref={ref} className="relative z-10 mx-auto -mt-16 w-[calc(100%-2.5rem)] max-w-[1120px] sm:-mt-20">
      <div className="rounded-2xl bg-green px-5 py-8 shadow-[0px_12px_30px_rgba(128,178,48,0.25)] sm:px-8 sm:py-10">
        <div className="mb-6 text-center">
          <p className="font-[family-name:var(--font-poppins)] text-sm font-light text-white/90">
            Impact
          </p>
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-medium text-white sm:text-4xl">
            Our Impact
          </h2>
          <div className="mt-3 flex justify-center">
            <AssetImage
              src="/images/icons/impact-line.svg"
              alt=""
              width={140}
              height={16}
              className="h-4 w-auto"
            />
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 ">
          {stats.map((stat, index) => (
            <div key={index} className="text-white text-center lg:text-start">
              <p className="font-[family-name:var(--font-poppins)] text-4xl font-semibold leading-none">
                <CountUp value={stat.value} suffix={stat.suffix} start={inView} />
              </p>
              <p className="mt-3 text-sm leading-6 text-white/95">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
