import { TopBar, Navbar } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Digital Marketing Services - Printec | Save Time & Avoid Wasted Spend",
  description: "Strategic digital marketing services that move the needle. Get results with our unified marketing approach.",
}

export default function MarketingPage() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="min-h-screen">
        {/* Section 1: Dark Hero */}
        <section className="bg-accent text-center py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              SAVE TIME & AVOID WASTED SPEND!
            </h1>
          </div>
        </section>

        {/* Section 2: White Content */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-6 text-foreground/80 text-base md:text-lg leading-relaxed">
              <p>
                There's no shortage of AI tools and subscription platforms promising to handle your marketing. But in reality, they often require time, trial-and-error, and ongoing costs that don't always translate into real returns. Most business owners simply don't have the bandwidth to manage all of that effectively.
              </p>
              <p>
                That's where we come in. Instead of juggling multiple platforms and paying for tools you may never fully use, you get a dedicated team that handles everything for you. We simplify the process, eliminate unnecessary expenses, and give you back your time—so you can stay focused on running your business while we focus on helping it grow.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Dark CTA */}
        <section className="bg-accent text-center py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              DIGITAL MARKETING THAT ACTUALLY MOVES THE NEEDLE
            </h2>
          </div>
        </section>

        {/* Section 4: White Content */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-6 text-foreground/80 text-base md:text-lg leading-relaxed">
              <p>
                These days, when someone needs a service or product, their search starts online. If your business isn't showing up clearly and professionally—or your experience falls short on mobile—you're likely losing opportunities before you even know they existed.
              </p>
              <p>
                At Printec, we bring every piece of your digital marketing together in one place. From social media and email campaigns to SEO, paid ads, and content creation, everything is built to work as a unified system. The goal is simple: get your business in front of the right people and turn that attention into real leads and customers.
              </p>
              <p>
                Whether you're looking for help with a specific service or want a fully managed marketing strategy, we create plans that are connected, trackable, and continually improved over time. When your branding and marketing are aligned, every effort builds on the last—creating steady, measurable growth instead of scattered results.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Dark Services Overview */}
        <section className="bg-accent text-center py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              OUR DIGITAL MARKETING SERVICES
            </h2>
          </div>
        </section>

        {/* Section 6: Services Grid */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Search Engine Optimization (SEO)</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Get found where it counts. We optimize your website and content so you rank higher in search results, bringing qualified traffic to your site organically.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Paid Advertising</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Strategic paid campaigns across Google, social media, and other platforms. We target the right audience, manage your budget efficiently, and maximize ROI on every dollar spent.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Social Media Management</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Consistent, engaging social presence that builds community and drives engagement. We create content, manage posting schedules, and interact with your audience—so you don't have to.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Email Marketing</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Build relationships and drive repeat business with targeted email campaigns. We design, write, and manage campaigns that keep your audience engaged and coming back.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Content Creation</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Compelling blogs, videos, graphics, and copy that tell your story and attract your ideal customers. Great content builds trust and keeps people interested in what you do.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Analytics & Reporting</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Know what's working. We track performance across all channels, provide clear reporting, and continually optimize based on real data so your marketing gets smarter over time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Dark CTA */}
        <section className="bg-accent text-center py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
              Ready to Move the Needle?
            </h2>
            <p className="text-accent-foreground text-lg mb-8 leading-relaxed">
              Let's talk about your marketing goals and how we can help you reach them. Schedule a consultation with our team today.
            </p>
            <button className="px-8 py-3 bg-primary text-accent font-semibold rounded-lg hover:bg-primary/90 transition-colors inline-block">
              Get Started
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
