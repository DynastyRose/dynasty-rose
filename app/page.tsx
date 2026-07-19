"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import FadeIn from "@/components/FadeIn";

export default function Home() { 
  const [formStatus, setFormStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const images = [
  "/hero-mining.jpg",
  "/hero-infrastructure.jpg",
  "/hero-logistics.jpg",
  "/hero-port.jpg",
  "/hero-construction.jpg",
];

const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  }, 5000);

  return () => clearInterval(interval);
}, [images.length]);

const handleSubmit = async (event: any) => {
  event.preventDefault();

  setIsSubmitting(true);
  setFormStatus("");

  const form = event.currentTarget;
  const formData = new FormData(form);

  try {
    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (result.success) {
      setFormStatus(
        "Thank you for your enquiry. Our team will contact you shortly."
      );

      form.reset();
    } else {
      setFormStatus(
        "Sorry, your enquiry could not be sent. Please try again."
      );
    }
  } catch {
    setFormStatus(
      "Sorry, your enquiry could not be sent. Please try again."
    );
    } finally {
    setIsSubmitting(false);
  }
};

return (
    <>
      <Navbar />

      <main
  id="home"
  className="relative flex min-h-screen items-center pt-[160px] md:pt-[220px] transition-[background-image] duration-1000 ease-in-out"
  style={{
    backgroundImage: `url(${images[currentImage]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
        <div className="absolute inset-0 bg-[#0B1F3A]/75"></div>
<div className="relative mx-auto max-w-7xl px-10">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#C9A227]">
            African Expertise • International Standards
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] text-white md:text-5xl lg:text-7xl">
            Engineering Growth Across Africa
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 md:text-xl md:leading-9 text-gray-300">
            Dynasty Rose International delivers mining,
            infrastructure, logistics, transport and strategic
            development solutions across Africa.
          </p>

          <div className="mt-12 flex flex-wrap gap-6">
            <a
  href="#contact"
  className="rounded-full bg-[#C9A227] px-8 py-4 font-semibold text-[#0B1F3A] transition hover:-translate-y-2"
>
  Discuss Your Project
</a><a
  href="#services"
  className="rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0B1F3A]"
>
  Explore Services
</a>
          </div>

        </div>
      </main>
      <section id="services" className="bg-white px-10 py-24">
         <FadeIn>
  <div className="mx-auto max-w-7xl">
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
  
      What We Do
    </p>

    <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:items-end">
      <h2 className="text-3xl font-bold text-[#0B1F3A] md:text-4xl lg:text-5xl">
        Integrated solutions for Africa&apos;s growth and development
      </h2>

      <p className="max-w-2xl text-lg leading-8 text-gray-600">
        We support governments, institutions and private-sector partners
        through infrastructure delivery, mining services, logistics,
        transport and strategic project development.
      </p>
    </div>

    <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[
        {
          number: "01",
          title: "Mining",
          text: "Mining support, project coordination and strategic opportunities across the resources sector.",
        },
        {
          number: "02",
          title: "Construction",
          text: "Delivery support for commercial, industrial and public-sector construction projects.",
        },
        {
          number: "03",
          title: "Infrastructure",
          text: "Roads, transport systems and essential infrastructure designed to enable long-term growth.",
        },
        {
          number: "04",
          title: "Logistics",
          text: "Reliable movement of equipment, materials and goods across local and regional markets.",
        },
        {
          number: "05",
          title: "Project Management",
          text: "Structured oversight from early planning and procurement through delivery and completion.",
        },
        {
          number: "06",
          title: "Strategic Partnerships",
          text: "Connecting governments, investors, contractors and institutions to unlock viable opportunities.",
        },
      ].map((service) => (
        <div
          key={service.number}
          className="group border border-gray-200 p-8 transition duration-300 hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-xl"
        >
          <p className="text-sm font-semibold text-[#C9A227]">
            {service.number}
          </p>

          <h3 className="mt-6 text-2xl font-bold text-[#0B1F3A]">
            {service.title}
          </h3>

          <p className="mt-4 leading-7 text-gray-600">
            {service.text}
          </p>

          <p className="mt-8 font-semibold text-[#0B1F3A] transition group-hover:text-[#C9A227]">
            Learn more →
          </p>
        </div>
      ))}
    </div>
  </div>
  </FadeIn>
</section>

<section id="about" className="bg-[#F8F9FB] px-10 py-24">
  <FadeIn>
  <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
        About Dynasty Rose International
      </p>

      <h2 className="mt-6 text-4xl font-bold leading-tight text-[#0B1F3A] lg:text-5xl">
        Building partnerships that drive Africa forward.
      </h2>

      <p className="mt-8 text-lg leading-8 text-gray-600">
        Dynasty Rose International is a Ghana-founded company focused on
        infrastructure, mining, logistics, transport and strategic
        development initiatives across Africa.
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-600">
        We work with governments, institutions, investors and private-sector
        partners to identify opportunities, coordinate projects and deliver
        sustainable growth through world-class standards and African expertise.
      </p>

      <button className="mt-10 rounded-full bg-[#0B1F3A] px-8 py-4 font-semibold text-white">
        href="#industries"
      </button>
    </div>

    <div className="rounded-3xl bg-[#0B1F3A] p-12 text-white shadow-2xl">

      <div className="grid gap-10 sm:grid-cols-2">

        <div>
          <h3 className="text-5xl font-bold text-[#C9A227]">
            Africa
          </h3>

          <p className="mt-3 text-gray-300">
            Focused on opportunities across the continent.
          </p>
        </div>

        <div>
          <h3 className="text-5xl font-bold text-[#C9A227]">
            Multi
          </h3>

          <p className="mt-3 text-gray-300">
            Sector expertise across infrastructure and development.
          </p>
        </div>

        <div>
          <h3 className="text-5xl font-bold text-[#C9A227]">
            Public
          </h3>

          <p className="mt-3 text-gray-300">
            Government and institutional engagement capabilities.
          </p>
        </div>

        <div>
          <h3 className="text-5xl font-bold text-[#C9A227]">
            Global
          </h3>

          <p className="mt-3 text-gray-300">
            International standards and strategic partnerships.
          </p>
        </div>

      </div>
    </div>

  </div>
  </FadeIn>
</section>
<section id="industries" className="bg-[#0B1F3A] px-10 py-24">
  <div className="mx-auto max-w-7xl">
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
      Industries We Serve
    </p>

    <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:items-end">
      <h2 className="text-3xl font-bold text-[#0B1F3A] md:text-4xl lg:text-5xl">
        Supporting the sectors shaping Africa&apos;s future
      </h2>

      <p className="max-w-2xl text-lg leading-8 text-gray-300">
        Our multidisciplinary approach enables us to support complex projects,
        connect strategic partners and deliver opportunities across key growth
        industries.
      </p>
    </div>

    <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[
        {
          title: "Mining & Resources",
          image: "/hero-mining.jpg",
        },
        {
          title: "Infrastructure",
          image: "/hero-infrastructure.jpg",
        },
        {
          title: "Logistics & Transport",
          image: "/hero-logistics.jpg",
        },
        {
          title: "Ports & Trade",
          image: "/hero-port.jpg",
        },
        {
          title: "Construction",
          image: "/hero-construction.jpg",
        },
        {
          title: "Government & Strategic Projects",
          image: "/hero-infrastructure.jpg",
        },
      ].map((industry) => (
        <div
          key={industry.title}
          className="group relative min-h-[380px] overflow-hidden rounded-2xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
            style={{
              backgroundImage: `url(${industry.image})`,
            }}
          ></div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/45 to-transparent"></div>

          <div className="absolute inset-x-0 bottom-0 p-8">
            <div className="mb-5 h-[2px] w-12 bg-[#C9A227] transition-all duration-300 group-hover:w-24"></div>

            <h3 className="text-2xl font-bold text-white">
              {industry.title}
            </h3>

            <p className="mt-4 text-gray-300 opacity-0 transition duration-300 group-hover:opacity-100">
              Explore our capabilities and partnership opportunities within
              this sector.
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section><section className="bg-white px-10 py-24">
  <div className="mx-auto max-w-7xl">
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
          Why Dynasty Rose
        </p>

        <h2 className="text-3xl font-bold text-[#0B1F3A] md:text-4xl lg:text-5xl">
          A trusted bridge between opportunity and execution.
        </h2>

        <p className="mt-8 text-lg leading-8 text-gray-600">
          We combine deep regional understanding with international business
          standards to help partners navigate opportunities, coordinate
          stakeholders and move complex projects forward.
        </p>

        <p className="mt-6 text-lg leading-8 text-gray-600">
          Our strength lies in bringing the right people, resources and
          expertise together around a shared objective.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            number: "01",
            title: "African Expertise",
            text: "Local insight and a strong understanding of Africa’s business, institutional and development landscape.",
          },
          {
            number: "02",
            title: "International Standards",
            text: "Professional delivery, accountable processes and globally informed operating practices.",
          },
          {
            number: "03",
            title: "Strategic Relationships",
            text: "Connecting governments, investors, contractors, suppliers and institutions around viable opportunities.",
          },
          {
            number: "04",
            title: "Integrated Capabilities",
            text: "Coordinated support across mining, infrastructure, construction, logistics and project development.",
          },
          {
            number: "05",
            title: "Execution Focus",
            text: "Turning strategic conversations into structured actions, partnerships and measurable progress.",
          },
          {
            number: "06",
            title: "Long-Term Value",
            text: "Building relationships and projects designed to create sustainable economic and social impact.",
          },
        ].map((item) => (
          <div
            key={item.number}
            className="border-l-2 border-[#C9A227] bg-[#F8F9FB] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-sm font-bold text-[#C9A227]">
              {item.number}
            </p>

            <h3 className="mt-5 text-xl font-bold text-[#0B1F3A]">
              {item.title}
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
</section> <section id="projects" className="bg-[#F8F9FB] px-10 py-24">
  <div className="mx-auto max-w-7xl">

    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
      Featured Projects
    </p>

    <h2 className="mt-6 max-w-4xl text-4xl font-bold text-[#0B1F3A] lg:text-5xl">
      Supporting transformational projects across Africa.
    </h2>

    <div className="mt-16 grid gap-8 lg:grid-cols-3">

      {[
        {
          title: "Mining Development Initiative",
          text: "Strategic coordination and stakeholder engagement within the mining sector.",
        },
        {
          title: "Regional Infrastructure Programme",
          text: "Supporting infrastructure delivery and long-term economic development projects.",
        },
        {
          title: "Transport & Logistics Expansion",
          text: "Facilitating logistics networks and transport partnerships across emerging markets.",
        },
      ].map((project) => (
        <div
          key={project.title}
          className="rounded-2xl border border-gray-200 bg-white p-10 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="mb-6 h-1 w-16 bg-[#C9A227]"></div>

          <h3 className="text-2xl font-bold text-[#0B1F3A]">
            {project.title}
          </h3>

          <p className="mt-5 leading-8 text-gray-600">
            {project.text}
          </p>
        </div>
      ))}

    </div>
  </div>
</section> <section
  id="contact"
  className="relative overflow-hidden bg-[#C9A227] px-10 py-24"
>
  <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#0B1F3A]/15"></div>
  <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-[#0B1F3A]/15"></div>

  <div className="relative mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#0B1F3A]">
        Let&apos;s Work Together
      </p>

      <h2 className="mt-6 text-4xl font-bold leading-tight text-[#0B1F3A] lg:text-6xl">
        Let&apos;s build Africa&apos;s future together.
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-[#0B1F3A]/80">
        Whether you are developing infrastructure, exploring an investment
        opportunity or seeking a strategic project partner, Dynasty Rose
        International is ready to engage.
      </p>
    </div>

   <form
  onSubmit={handleSubmit}
  className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl"

><input
  type="hidden"
  name="access_key"
  value="42b7e6a3-8cfa-4778-bc86-6c0bf877889c"
/>

<input
  type="hidden"
  name="subject"
  value="New Dynasty Rose Website Enquiry"
/>

<input
  type="hidden"
  name="from_name"
  value="Dynasty Rose International Website"
/>

<input
  type="checkbox"
  name="botcheck"
  className="hidden"
  style={{ display: "none" }}
/>
  <div className="grid gap-6 sm:grid-cols-2">
    <div>
      <label
        htmlFor="name"
        className="mb-2 block text-sm font-semibold text-[#0B1F3A]"
      >
        Full Name
      </label>

      <input
        id="name"
        name="name"
        type="text"
        required
        placeholder="Your name"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[#0B1F3A] outline-none transition focus:border-[#C9A227]"
      />
    </div>

    <div>
      <label
        htmlFor="email"
        className="mb-2 block text-sm font-semibold text-[#0B1F3A]"
      >
        Email Address
      </label>

      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="you@company.com"
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[#0B1F3A] outline-none transition focus:border-[#C9A227]"
      />
    </div>
  </div>

  <div className="mt-6">
    <label
      htmlFor="company"
      className="mb-2 block text-sm font-semibold text-[#0B1F3A]"
    >
      Company or Organisation
    </label>

    <input
      id="company"
      name="company"
      type="text"
      required
      placeholder="Company name"
      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[#0B1F3A] outline-none transition focus:border-[#C9A227]"
    />
  </div>

  <div className="mt-6">
    <label
      htmlFor="message"
      className="mb-2 block text-sm font-semibold text-[#0B1F3A]"
    >
      Project Details
    </label>

    <textarea
      id="message"
      name="message"
      rows={5}
      required
      placeholder="Tell us about your project or opportunity"
      className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-[#0B1F3A] outline-none transition focus:border-[#C9A227]"
    ></textarea>
  </div>

  <button
  type="submit"
  disabled={isSubmitting}
  className="mt-6 w-full rounded-full bg-[#0B1F3A] px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#142F54] disabled:opacity-60"
>
  {isSubmitting
    ? "Sending Enquiry..."
    : "Send Enquiry"}
</button>
{formStatus && (
  <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700">
    {formStatus}
  </p>
)}
</form>
  </div>
</section><footer className="bg-[#07172C] px-10 pb-10 pt-20 text-white">
  <div className="mx-auto max-w-7xl">
    <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-4">
      <div className="lg:col-span-1">
        <img
          src="/logo-white.png"
          alt="Dynasty Rose International"
          className="h-auto w-40"
        />

        <p className="mt-6 max-w-sm leading-7 text-gray-400">
          African expertise and international standards across mining,
          infrastructure, logistics, transport and strategic development.
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-[#C9A227]">
          Company
        </h3>

        <div className="mt-6 flex flex-col gap-4 text-gray-300">
          <a href="#" className="transition hover:text-white">
            About Us
          </a>

          <a href="#" className="transition hover:text-white">
            Our Services
          </a>

          <a href="#" className="transition hover:text-white">
            Industries
          </a>

          <a href="#" className="transition hover:text-white">
            Projects
          </a>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-[#C9A227]">
          Capabilities
        </h3>

        <div className="mt-6 flex flex-col gap-4 text-gray-300">
          <p>Mining</p>
          <p>Construction</p>
          <p>Infrastructure</p>
          <p>Logistics & Transport</p>
          <p>Strategic Partnerships</p>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-[#C9A227]">
          Contact
        </h3>

        <div className="mt-6 space-y-4 leading-7 text-gray-300">
          <p>Accra, Ghana</p>
          <p>info@dynastyroseinternational.com</p>
          <p>+233 XX XXX XXXX</p>
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-4 pt-8 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
      <p>
        © {new Date().getFullYear()} Dynasty Rose International. All rights
        reserved.
      </p>

      <div className="flex gap-6">
        <a href="#" className="transition hover:text-white">
          Privacy Policy
        </a>

        <a href="#" className="transition hover:text-white">
          Terms
        </a>
      </div>
    </div>
  </div>
</footer>
    </>
  );
} 
