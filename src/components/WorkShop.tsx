import { WorkshopImage } from "@/assets";
import dynamic from "next/dynamic";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import Button from "./ui/Button";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const CustomImage = dynamic(() => import("@/components/ui/CustomImage"), {
  ssr: true,
});

function WorkShop() {
  return (
    <AnimatedWrapper variant={fadeInUp(0.3)}>
      <div className="bg-black/10 p-4 sm:p-10 xl:p-14 rounded-xl space-y-10">
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2">
            <div className="space-y-6">
              <AnimatedButton
                name={"Signature ScaleX Workshop"}
                color="bg-white"
              />
              <div>
                <h2 className="heading-dark !text-primary-500">ScaleX</h2>
                <h2 className="heading-dark">Accelerate Your AI Journey:</h2>
                <h2 className="heading-dark !text-primary-500">
                  No String Attached
                </h2>
              </div>
              <p className="text-500">
                Uncover high-impact use cases and build an actionable roadmap to
                leverage AI, Generative AI, and other cutting-edge technologies
                within your organization.
              </p>
              <p className="text-500">
                Feeling the urgency of AI but unsure of the strategic path? Our
                focused, one-day ScaleX Workshop brings Mighty Tech experts
                directly to your team. We’ll collaborate to identify the most
                relevant and profitable applications of exponential technologies
                for your unique business, delivering a clear, prioritized action
                plan to drive significant growth.
              </p>
              <Button name="Book Your High-Impact ScaleX Workshop" />
            </div>
          </div>
          <div className="lg:space-y-6">
            <div className="flex justify-end">
              <CustomImage src={WorkshopImage.src} height={500} width={700} />
            </div>
          </div>
        </div>
      </div>
    </AnimatedWrapper>
  );
}

export default WorkShop;
