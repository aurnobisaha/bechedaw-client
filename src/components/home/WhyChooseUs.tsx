
import {
  BadgeCheck,
  ShieldCheck,
  CreditCard,
  Star,
  Bot,
} from "lucide-react";

const benefits = [
  {
    title: "Verified Sellers",
    description:
      "Shop confidently with sellers who have been reviewed and approved by our admin team.",
    icon: BadgeCheck,
  },
  {
    title: "Moderated Listings",
    description:
      "Every product listing is reviewed before appearing publicly on our marketplace.",
    icon: ShieldCheck,
  },
  {
    title: "Secure Payments",
    description:
      "Enjoy a safer shopping experience with secure and verified payment processing.",
    icon: CreditCard,
  },
  {
    title: "Community Reviews",
    description:
      "Read buyer feedback and reviews to make better purchasing decisions.",
    icon: Star,
  },
  {
    title: "AI Assistant",
    description:
      "Get help finding suitable products and answers to your marketplace questions.",
    icon: Bot,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-orange-50 px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-500">
            The BecheDaw Advantage
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
            Why Choose BecheDaw?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            We make buying and selling pre-owned products easier,
            safer and more convenient for everyone.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-xl border border-orange-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
