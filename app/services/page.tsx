import Image from "next/image"
import { TopBar, Navbar } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Services - Printec | Get Found. Get Noticed. Get Results.",
  description: "Premium web design and printing solutions. Our proven process delivers results for your business.",
}

export default function ServicesPage() {
  const designProcess = [
    {
      num: 1,
      title: "Discovery & Strategy",
      desc: "We get to know your business inside and out—analyzing your goals, audience and competitive landscape.",
    },
    {
      num: 2,
      title: "Site Mapping & UI Planning",
      desc: "We create a clear, intuitive layout that properly structures information and guides your visitors.",
    },
    {
      num: 3,
      title: "SEO Optimized Content Writing",
      desc: "Our expert writers craft content that tells your story and helps you rank higher in search results.",
    },
    {
      num: 4,
      title: "Design & Development",
      desc: "We bring your brand to life with stunning visuals, expert coding and flawless performance.",
    },
    {
      num: 5,
      title: "Launch & Optimization",
      desc: "Your fully optimized site goes live. It will be tested, secured and designed for optimal lead conversion.",
    },
  ]

  const services = [
    {
      title: "Flexible, growth-ready websites (WordPress-based builds)",
      desc: "This is for businesses that want room to grow. You get a strong foundation that can evolve over time, with the ability to easily integrate custom and expand functionality as your business scales. It's a long-term solution built for stability, visibility, and control.",
    },
    {
      title: "Simple, streamlined website platforms",
      desc: "For businesses that want something clean, modern, and easy to manage without a steep learning curve. These builds focus on clarity and presentation, giving you a professional online presence without unnecessary complexity or ongoing hassle.",
    },
    {
      title: "Fully custom, built websites",
      desc: "For companies that want something truly unique. Nothing off the shelf—everything is built specifically around your brand, your functionality needs, and the experience you want your customers to have. This is the most tailored option for businesses that want total creative and technical freedom.",
    },
    {
      title: "Online stores and e-commerce websites",
      desc: "For businesses selling products or services online, we build websites designed to make the buying experience simple, smooth, and secure for your customers. From product browsing to checkout, everything is architected to support sales and growth.",
    },
    {
      title: "E-commerce website support & optimization",
      desc: "For businesses that already have an online store, we can step in to improve performance, design, and functionality. Whether your site is built on Shopify, WooCommerce, or another platform, we help refine the user experience, fix problem areas, and optimize the flow to increase conversions and overall sales performance.",
    },
    {
      title: "Hosted or hybrid builds",
      desc: "Sometimes the best solution is a SaaS-starting with a strong platform and adding custom features where they matter most. This gives you flexibility without unnecessary complexity or cost.",
    },
    {
      title: "Focused landing pages and campaign sites",
      desc: "When you need one clear message and one clear action. These pages are designed to remove distractions and guide visitors toward contacting you, booking, or buying—especially effective for ads, promotions, and special campaigns.",
    },
  ]

  const whyChooseUs = [
    {
      title: "Brand forward. Doesn't just look great, it works for your business.",
      desc: "Every site we build is thoughtfully designed with the right mix of colors, fonts, visuals, and messaging to reflect your brand. Everything works together to create a cohesive online experience.",
    },
    {
      title: "SEO as an added service. A great website only does so far if 4 people can't find it.",
      desc: "That's why we offer SEO as an additional service you can choose to layer on. This includes optimizing your site's structure, content, and technical setup to help improve your visibility in search. We can also incorporate newer strategies like AI optimization to keep you competitive.",
    },
    {
      title: "Designed to convert. A good-looking website is important, but it needs to do more than just look nice.",
      desc: "Our sites are built with intention in mind, using clear calls to action, easy navigation, and a strategy focused on turning visitors into customers.",
    },
    {
      title: "Fast and incredibly stable. A slow or clunky website can cost you business every day.",
      desc: "We build sites that load quickly, perform smoothly, and look great on any device to keep users engaged and more likely to take action.",
    },
    {
      title: "Built in WordPress or we can use other platforms.",
      desc: "It's sometimes the best solution is a SaaS-starting with a strong platform and adding custom features where they matter most. This gives you flexibility without unnecessary complexity or cost.",
    },
    {
      title: "Other platform options. If WordPress isn't the right fit, we can design your website on other platforms.",
      desc: "Based on your specific needs and preferences. Whether you want something more streamlined, highly design focused, or tailored to a certain type of business, we'll recommend the best option and build a site that works the way you want it to.",
    },
  ]

  return (
    <>
      <TopBar />
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-accent text-accent-foreground py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              {/* Left - Image */}
              <div className="relative h-72 md:h-96">
                <Image
                  src="/images/design-process.jpg"
                  alt="Responsive design across devices"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="eager"
                />
              </div>

              {/* Right - Content */}
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-primary">
                  Get Found. Get Noticed. Get Results
                </h1>

                <div className="space-y-4 text-accent-foreground/95 text-sm md:text-base leading-relaxed">
                  <p>
                    Your website should do a lot more than just exist. It's often the first interaction people have with your brand, and it should work hard for your business.
                  </p>
                  <p>
                    It's not showing up in search results, turning visitors into leads, and reinforcing who you are as a brand. It's not doing its job.
                  </p>
                  <p>
                    At Fresh Work Factory, we handle everything from design to content to development with both form and function in mind.
                  </p>
                  <p>
                    There's no reason to choose between a site that looks great and one that performs well, you should have both.
                  </p>
                  <p>
                    We build websites that not only stand out visually but also work behind the scenes to support your growth.
                  </p>
                  <p>
                    Once your site is live, we're here to help you keep it running strong with ongoing management and digital marketing support whenever you need it.
                  </p>
                </div>

                {/* Process List */}
                <div className="pt-4">
                  <h3 className="text-primary font-bold text-sm md:text-base mb-4">OUR PROVEN WEB DESIGN PROCESS</h3>
                  <ol className="space-y-2 text-xs md:text-sm leading-relaxed">
                    {designProcess.map((step) => (
                      <li key={step.num} className="flex gap-2">
                        <span className="font-bold text-primary flex-shrink-0">{step.num}.</span>
                        <span>
                          <strong className="text-primary">{step.title}</strong> — {step.desc}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Approach Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Our Approach To Building Your One Of a Kind Website
            </h2>

            <p className="text-foreground/90 text-center mb-12 leading-relaxed">
              Every business is different, and your website should be built around how you actually operate—not forced into a one-size-fits-all solution. That's why we offer different ways to help your website do its job, each designed to match your goals, your budget, and how much control you want moving forward.
            </p>

            <div className="space-y-8">
              {services.map((service, idx) => (
                <div key={idx}>
                  <h3 className="text-lg font-bold text-pink-600 mb-2">{service.title}</h3>
                  <p className="text-foreground/90 text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-accent text-accent-foreground py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Why Choose Us To help build your website ?
            </h2>

            <p className="text-center text-primary text-base md:text-lg mb-12 leading-relaxed">
              We take a lot of pride in the brands we build, and we're pretty protective of them. When you work with us on your website, you can feel that we're truly invested in how it performs and expertise. We've already put a great deal of thought into building your brand and getting it the potential to make a real impact–now it's time to bring that to life with the right website.
            </p>

            <p className="text-center text-primary font-semibold text-sm md:text-base mb-12">
              Here's what you can expect from The Fresh Work Factory :
            </p>

            <div className="space-y-8">
              {whyChooseUs.map((item, idx) => (
                <div key={idx}>
                  <h3 className="text-primary font-bold mb-2 text-sm md:text-base">{item.title}</h3>
                  <p className="text-accent-foreground/95 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
