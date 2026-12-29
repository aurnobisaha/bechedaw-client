
import {
  UserPlus,
  Search,
  Handshake,
  PackageCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create an Account",
    description:
      "Sign up on BecheDaw and join our community of buyers and sellers.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Find or List Products",
    description:
      "Explore pre-owned products or list your unused items for sale.",
    icon: Search,
  },
  {
    number: "03",
    title: "Connect & Purchase",
    description:
      "Connect with sellers and complete your purchase securely.",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Enjoy Your Deal",
    description:
      "Receive your product and enjoy a great deal with BecheDaw.",
    icon: PackageCheck,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-500">
            Simple & Easy Process
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
            How It Works
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Buying and selling pre-owned products has never been easier.
            Follow these four simple steps.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group rounded-xl border border-gray-100 bg-orange-50 p-6 text-center transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-white transition group-hover:rotate-6">
                  <Icon size={30} />
                </div>

                <p className="mt-5 text-sm font-bold text-orange-500">
                  STEP {step.number}
                </p>

                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
