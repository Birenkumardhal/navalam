import Image from "@/components/ui/Image";
// import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { useLightbox } from "@/components/ui/Lightbox";
import Link from "@/components/ui/Link";
import { FaBookOpen, FaChalkboardUser, FaChildren, FaClock } from "react-icons/fa6";
const detailsBody =
  "Education Support aims to help children who need additional learning support. Navalam Foundation hopes to provide learning materials and connect children with volunteer or partner-led academic guidance where available. The goal is to help children study regularly, build confidence, and remain engaged in school.";
const objectives = [
  { title: "Learning Materials", description: "We aim to help children access notebooks, books, and stationery so they can participate in class.", icon: <FaBookOpen /> },
  { title: "Volunteer Learning Support", description: "With trained volunteers or education partners, we aim to help children revisit difficult lessons and ask questions.", icon: <FaChalkboardUser /> },
  { title: "After-School Support", description: "We aim to offer short learning sessions that help children complete their work and stay engaged with school.", icon: <FaClock /> },
  { title: "School Readiness", description: "We aim to support younger children with early learning activities and materials as they prepare for school.", icon: <FaChildren /> },
];
const galleryImages = [
  {
    src: "/images/education-support/gallery-1.webp",
    alt: "Children taking part in a learning activity",
    className: "rounded-tl-[100px]",
  },
  { src: "/images/education-support/gallery-2.webp",
    alt: "Students working together in class", className: "" },
  {
    src: "/images/education-support/gallery-3.webp",
    alt: "A volunteer helping children with their studies",
    className: "rounded-tr-[100px]",
  },
  {
    src: "/images/education-support/gallery-4.webp",
    alt: "Children reading with learning materials",
    className: "rounded-bl-[100px]",
  },
  { src: "/images/education-support/gallery-5.webp",
    alt: "A group learning session", className: "" },
  {
    src: "/images/education-support/gallery-6.webp",
    alt: "Children ready for school",
    className: "rounded-br-[100px]",
  },
];
function ObjectiveCard({ title, description, icon }) {
  return (
    <article className="flex h-auto w-full flex-col rounded-[36px] bg-white px-[30px] pb-[28px] pt-[28px] text-center lg:text-start">
      <div className="mx-auto flex h-[77px] w-[77px] items-center justify-center rounded-[8px] border border-green bg-[rgba(128,178,48,0.04)] p-2 text-3xl text-green lg:mx-0">
        {icon}
      </div>
      <h3 className="mt-[26px] font-[family-name:var(--font-poppins)] text-[20px] font-medium leading-[26px] text-[#514c4c]">
        {title}
      </h3>
      <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] leading-[1.5] text-[#6b6b6b] mb-3">
        {description}
      </p>
      <div className="mt-auto ">
        {/* <Button variant="outline-orange" className="h-[50px] w-[154px] px-0 text-[22px] leading-normal">
          Donate
        </Button> */}
        {/* <Button size="lg" className="mt-5">
          Donate Now
        </Button> */}
              <Link
              href="/donate"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Ways to Support
            </Link>
      </div>
    </article>
  );
}
export function EducationSupportPage() {
  const [openImage, lightbox] = useLightbox(galleryImages);
  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
<div
  className="bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `
      linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
      url('/images/education-support/hero.webp')
    `,
  }}
>
  <section className="relative mt-[11px]">
    <div className="relative mx-auto flex h-[311px] max-w-[1400px] flex-col items-center justify-center overflow-hidden px-6 text-center text-white lg:h-[372px]">
      <h1 className="font-[family-name:var(--font-poppins)] text-[35px] leading-[1.1] lg:text-[65px]">
        <span className="font-semibold">Education</span> Support
      </h1>

      <p className="mt-4 mb-5 max-w-[616px] font-[family-name:var(--font-poppins)] text-[18px] font-light leading-[30px] lg:text-[18px]">
        We aim to support children with learning materials, volunteer guidance, and after-school assistance to help them stay engaged in education.
      </p>

      {/* <Button size="lg" className="mt-5">
        Donate Now
      </Button> */}
      <Link
              href="/donate"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Ways to Support
            </Link>
    </div>
  </section>
</div>
      <section className="mx-auto max-w-[1400px] px-[27px] py-16 lg:px-[46px] lg:py-[84px]">
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-poppins)] text-[32px] leading-[1.1] text-[#232222] lg:text-[45px] lg:leading-[61px]">
            <span className="relative inline-block font-medium">
              Education
              <span className="absolute -bottom-2 left-0 h-[2px] w-[102px] bg-green" />
            </span>{" "}
            Support
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:mt-[65px] lg:grid-cols-[510px_1fr] lg:gap-x-[65px]">
          <div className="relative flex justify-center items-center mx-auto h-[266px] w-full max-w-[510px] overflow-hidden rounded-bl-[84px] rounded-tr-[84px] lg:mx-0 lg:h-[450px]">
            <Image
              src="/images/education-support/details.webp"
              alt="Students reading together"
              cover
              className="object-cover"
              sizes="638px"
            />
          </div>
          <div className="lg:pt-8">
            <p className="font-[family-name:var(--font-poppins)] text-[26px] font-normal leading-[1.2] text-[#232222] lg:text-[24px] lg:leading-[39px]">
              Education is the foundation of a strong society.
            </p>
            <p className="mt-6 text-justify font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[25px] text-[#3d3d3d] lg:mt-5 lg:text-[15px] lg:leading-[28px]">
              {detailsBody}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f6f6] py-16 lg:py-[66px]">
        <div className="mx-auto max-w-[1400px] px-[27px] lg:pl-[93px] lg:pr-[62px]">
          <h2 className="font-[family-name:var(--font-poppins)] text-[29px] font-medium leading-[1.1] lg:text-[34px] lg:leading-[61px]">
            <span className="text-green">How We Support Education</span>
          </h2>
          <div className="mt-[85px] grid gap-[21px] sm:grid-cols-2 xl:grid-cols-4">
            {objectives.map((objective) => (
              <ObjectiveCard key={objective.title} title={objective.title} description={objective.description} icon={objective.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-[27px] py-16 lg:px-[46px] lg:py-[84px]">
        <div className="relative mx-auto flex h-[118px] w-full max-w-[422px] items-center justify-center sm:h-[144px]">
          {/* <div className="absolute inset-0 rounded-bl-[84px] rounded-tr-[84px] border border-orange"/>
          <span className="absolute -left-3 top-8 hidden h-[108px] w-px bg-orange lg:block"/>
          <span className="absolute -left-3 top-8 hidden h-px w-[78px] bg-orange lg:block"/>
          <span className="absolute -right-3 bottom-8 hidden h-[108px] w-px bg-orange lg:block"/>
          <span className="absolute -right-3 bottom-8 hidden h-px w-[78px] bg-orange lg:block"/> */}
          <h2 className="relative font-[family-name:var(--font-poppins)] text-[34px] leading-[61px] text-orange lg:text-[45px]">
            Gallery
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1301px] gap-5 sm:grid-cols-2 lg:mt-[47px] xl:grid-cols-3">
          {galleryImages.map((image, index) => (
            <button
              type="button"
              key={image.src}
              onClick={() => openImage(index)}
              aria-label={`View larger: ${image.alt}`}
              className={`group relative aspect-[527/300] w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-4 focus-visible:outline-green ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
                sizes="527px"
              />
            </button>
          ))}
        </div>
        {lightbox}
      </section>

      <NewsletterSection />
    </main>
  );
}
