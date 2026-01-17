import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Image from "next/image";

const benefits = [
  "Gaining real-world experience",
  "Gaining a strong activity to put on your resume, LinkedIn, etc.",
  "Create work to add to your portfolio",
  "Gain volunteer hours",
  "Opportunities to develop and improve skills",
];

export default function Impact() {
  return (
    <>
      <PageHeader
        title="Marketing That Matters"
        subtitle="Using the power of marketing to create positive change in our community."
      />

      {/* What is MTM Section with Background */}
      <section className="relative py-20 md:py-28">
        <Image
          src="/images/mtm-what-bg.png"
          alt="AMA UTD team at conference"
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-navy-950/85" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              What is Marketing That Matters?
            </h2>

            <p className="mt-6 text-gray-200 text-lg leading-relaxed">
              Marketing That Matters is a student-led committee under AMA dedicated to using the power of marketing to create positive change in our community. We partner with local nonprofits to provide creative marketing materials and strategies to further their cause while giving students hands-on experience to grow their skills and make a real impact.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section with Background */}
      <section className="relative py-20 md:py-28">
        <Image
          src="/images/mtm-why-bg.png"
          alt="AMA UTD team at studio"
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-navy-950/80" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  Why Should You Join?
                </h2>

                <p className="mt-4 text-gray-200 text-lg">
                  Marketing That Matters offers many incentives that include, but are not limited to:
                </p>

                <ul className="mt-6 space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white flex items-center justify-center mt-0.5">
                        <svg
                          className="w-4 h-4 text-navy-900"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-100 text-lg">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 text-center border border-white/20">
                <div className="w-20 h-20 mx-auto rounded-full bg-white/20 flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">
                  Make a Difference
                </h3>
                <p className="mt-3 text-gray-200">
                  Join us in creating meaningful marketing campaigns for nonprofits that need your skills.
                </p>
                <div className="mt-6">
                  <Button
                    href="https://docs.google.com/forms/d/e/1FAIpQLScyiuRam2WfhI-NHyFRtSDO3YFbX5rSFJU1Vrqjwu2Xv6s_6g/viewform"
                    variant="secondary"
                    external
                    className="bg-white text-navy-900 hover:bg-gray-100 border-white"
                  >
                    Express Interest
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 tracking-tight text-center">
            How It Works
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-navy-900 text-white flex items-center justify-center text-xl font-bold">
                1
              </div>
              <h3 className="mt-4 font-semibold text-navy-900">Connect</h3>
              <p className="mt-2 text-gray-600">
                We identify and partner with local nonprofits who need marketing support.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-navy-900 text-white flex items-center justify-center text-xl font-bold">
                2
              </div>
              <h3 className="mt-4 font-semibold text-navy-900">Create</h3>
              <p className="mt-2 text-gray-600">
                Student teams develop marketing strategies, content, and materials for our partners.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-navy-900 text-white flex items-center justify-center text-xl font-bold">
                3
              </div>
              <h3 className="mt-4 font-semibold text-navy-900">Impact</h3>
              <p className="mt-2 text-gray-600">
                Our work helps nonprofits reach more people and amplify their important missions.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="navy">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Ready to Make an Impact?
          </h2>
          <p className="mt-4 text-navy-200 text-lg max-w-xl mx-auto">
            Join Marketing That Matters and use your skills to help organizations that are making a difference in our community.
          </p>
          <div className="mt-8">
            <Button
              href="https://docs.google.com/forms/d/e/1FAIpQLScyiuRam2WfhI-NHyFRtSDO3YFbX5rSFJU1Vrqjwu2Xv6s_6g/viewform"
              variant="secondary"
              external
              className="bg-white text-navy-900 hover:bg-gray-100 border-white"
            >
              Get Involved
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
