import { useState } from "react";
import Image from "@/components/ui/Image";
import { Section } from "@/components/ui/Section";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Business Owner. New Delhi, India",
    avatar: "/images/testimonial/testi-1.jpg",
    quote:
      "I believe every child deserves an opportunity to build a better future. Supporting Navalam Foundation is my way of contributing to a society where education, care, and compassion reach those who need them most.",
  },
  {
    name: "Priya Mehta",
    role: "School Teacher. Mumbai, Maharashtra",
    avatar: "/images/testimonial/testi-2.jpg",
    quote:
      "Education can transform lives and create new opportunities. I believe in supporting initiatives that help children access learning resources and work toward a brighter future.",
  },
  {
    name: "Amit Patel",
    role: "Software Engineer.Bengaluru, Karnataka",
    avatar: "/images/testimonial/testi-3.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },

  {
    name: "Ananya Das",
    role: "Medical Doctor. Bhubaneswar, Odisha",
    avatar: "/images/testimonial/testi-4.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },
  {
    name: "Vikram Singh",
    role: "Chartered Accountant. Jaipur, Rajasthan",
    avatar: "/images/testimonial/testi-5.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },
  {
    name: "Neha Agarwal",
    role: "Entrepreneur. Kolkata, West Bengal",
    avatar: "/images/testimonial/testi-6.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },
  {
    name: "Suresh Kumar",
    role: "Civil Engineer. Bengaluru, Karnataka",
    avatar: "/images/testimonial/testi-7.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },
  {
    name: "Kavita Rao",
    role: "HR Manager. Hyderabad, Telangana",
    avatar: "/images/testimonial/testi-8.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },
  {
    name: "Arvind Verma",
    role: "Retired Government Officer. Lucknow, Uttar Pradesh",
    avatar: "/images/testimonial/testi-9.jpg",
    quote:
      "I believe small contributions can create meaningful change when we work together. I am glad to support a cause that aims to make a positive difference in people's lives.",
  },
];

function TestimonialCard({ item, featured = false }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white p-6 shadow-[0px_8px_24px_rgba(0,0,0,0.04)] ${
        featured ? "border-green" : "border-[#ececec]"
      }`}
    >
      <span
        className="font-[family-name:var(--font-poppins)] text-5xl leading-none text-green"
        aria-hidden
      >
        “
      </span>
      <p className="mt-2 flex-1 text-sm leading-7 text-[#5c5c5c]">
        {item.quote}
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-[#f0f0f0] pt-4">
        <Image
          src={item.avatar}
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div className="min-w-0 text-left">
          <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-[#2b2b2b]">
            {item.name}
          </p>
          <p className="text-xs text-[#8a8a8a]">{item.role}</p>
        </div>
      </div>
    </article>
  );
}

function ControlButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e4e4e4] bg-white text-xl text-[#2b2b2b] transition hover:border-orange hover:text-orange"
    >
      {children}
    </button>
  );
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const prev = () => setActive((index) => (index - 1 + count) % count);
  const next = () => setActive((index) => (index + 1) % count);
  const leftIndex = (active - 1 + count) % count;
  const rightIndex = (active + 1) % count;

  return (
    <Section>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="section-title">
          Voices from <span className="font-medium text-green">Our Community</span>
        </h2>
        <p className="section-copy mt-3">
          A few words from people who have worked alongside the foundation.
        </p>
      </div>

      <div
        className="mt-8"
        aria-roledescription="carousel"
        aria-label="Testimonials"
      >
        <div className="mx-auto max-w-xl md:hidden">
          <TestimonialCard item={testimonials[active]} featured />
        </div>

        <div className="hidden items-stretch gap-5 md:grid md:grid-cols-3">
          <button
            type="button"
            onClick={() => setActive(leftIndex)}
            className="text-left opacity-70 transition hover:opacity-100"
            aria-label={`Show ${testimonials[leftIndex].name}`}
          >
            <TestimonialCard item={testimonials[leftIndex]} />
          </button>
          <TestimonialCard item={testimonials[active]} featured />
          <button
            type="button"
            onClick={() => setActive(rightIndex)}
            className="text-left opacity-70 transition hover:opacity-100"
            aria-label={`Show ${testimonials[rightIndex].name}`}
          >
            <TestimonialCard item={testimonials[rightIndex]} />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <ControlButton label="Previous testimonial" onClick={prev}>
            ‹
          </ControlButton>
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Choose a testimonial"
          >
            {testimonials.map((item, index) => (
              <button
                key={item.avatar}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Go to testimonial ${index + 1}`}
                onClick={() => setActive(index)}
                className={`h-2 rounded-full transition-all ${
                  index === active
                    ? "w-6 bg-orange"
                    : "w-2 bg-[#d9d9d9] hover:bg-orange/70"
                }`}
              />
            ))}
          </div>
          <ControlButton label="Next testimonial" onClick={next}>
            ›
          </ControlButton>
        </div>
      </div>
    </Section>
  );
}
