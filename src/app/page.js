import LayoutOne from "@/components/Layout/LayoutOne";
import HeroSearch from "@/components/marketplace/HeroSearch";
import CategoryGrid from "@/components/marketplace/CategoryGrid";
import HowItWorks from "@/components/marketplace/HowItWorks";
import FeaturedRequests from "@/components/marketplace/FeaturedRequests";
import testimonialData from "@/data/testimonial/data.json";
import TestimonialOne from "@/components/Sections/Testimonial/TestimonialOne";

export default function home() {
  return (
    <>
      <LayoutOne>
        <HeroSearch />
        <CategoryGrid />
        <HowItWorks />
        <FeaturedRequests />
        <TestimonialOne data={testimonialData} />
      </LayoutOne>
    </>
  );
}
