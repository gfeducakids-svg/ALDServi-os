import { Pricing, PricingPlan } from "@/components/pricing";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing | Golden Era Services',
  description: 'Choose a plan that fits your needs and budget.',
};

const pricingPlans: PricingPlan[] = [
  {
    name: "Classic",
    price: "75",
    yearlyPrice: "60",
    period: "per month",
    features: [
      "Access to all standard services",
      "Priority booking",
      "Monthly style consultation",
      "10% off product purchases",
    ],
    description: "Perfect for maintaining your signature look.",
    buttonText: "Choose Classic",
    href: "/book",
    isPopular: false,
  },
  {
    name: "Premium",
    price: "150",
    yearlyPrice: "120",
    period: "per month",
    features: [
      "Everything in Classic",
      "Unlimited premium services",
      "Guest pass twice a month",
      "Exclusive access to new products",
      "Personalized grooming plan"
    ],
    description: "The ultimate experience for the discerning gentleman.",
    buttonText: "Choose Premium",
    href: "/book",
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Contact Us",
    yearlyPrice: "",
    period: "",
    features: [
        "Everything in Premium",
        "Corporate packages",
        "On-site services for events",
        "Dedicated account manager",
        "Custom billing",
    ],
    description: "Tailored solutions for your entire team or special events.",
    buttonText: "Contact Sales",
    href: "/contact", // Assuming a contact page exists or will be created
    isPopular: false,
  },
];


export default function PricingPage() {
  return (
    <Pricing
      plans={pricingPlans}
      title="Membership Tiers"
      description="Join the club and enjoy exclusive benefits. We offer flexible plans to fit your lifestyle."
    />
  );
}
