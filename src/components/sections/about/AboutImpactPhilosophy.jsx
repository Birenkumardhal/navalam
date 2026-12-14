import Image from "@/components/ui/Image";
const focusAreas = [
    "Education and Child Welfare",
    "Health and Nutrition",
    "Livelihoods and Empowerment",
    "Community-led Development",
];
export function AboutImpactPhilosophy() {
    return (<section className="relative h-auto min-h-[370px] w-full overflow-hidden lg:h-[550px]">
      <div>
      <Image src="/images/about/impact-bg.jpg" alt="" fill className="object-cover" sizes="100vw"/>
      <div className="absolute inset-0 bg-black/70"/>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-14">
        <h2 className="mt-5 text-center font-[family-name:var(--font-poppins)] text-5xl font-light text-white lg:text-[56px] lg:leading-[61px]">
          Impact <span className="font-medium text-yellow">Philosophy</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[990px] text-center font-[family-name:var(--font-poppins)] text-xl leading-[28px] text-white lg:mt-[20px] lg:text-[26px]">
          We believe meaningful impact begins with practical support, honest
          partnerships, and consistent care. We focus on helping children learn,
          families access essential support, and communities build a stronger,
          more sustainable future.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-[18px] lg:mt-[50px]">
          {focusAreas.map((label) => (<div key={label} className="flex h-[130px] w-[246px] items-center justify-center rounded-[8px] bg-[#ebebeb] px-5 text-center shadow-[0px_4px_6px_0px_rgba(0,0,0,0.25)]">
              <p className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[28px] text-orange">
                {label}
              </p>
            </div>))}
        </div>
      </div>
      </div>
    </section>);
}
