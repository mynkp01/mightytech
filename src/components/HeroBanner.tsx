import dynamic from "next/dynamic";
import AnimatedWrapper from "./ui/AnimatedWrapper";
import { BackgroundBeamsWithCollision } from "./ui/BackgroundBeamsWithCollision";
import Button from "./ui/Button";
import { Cover } from "./ui/Cover";
import { zoomIn } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});

function HeroBanner() {
  return (
    <div>
      <BackgroundBeamsWithCollision className="bg-gradient-to-br h-screen from-rosePink-50 via-white to-primary-100">
        <AnimatedWrapper variant={zoomIn(0.2)}>
          <div className="flex items-center justify-center">
            <div className="space-y-10 sm:space-y-16">
              <div className="space-y-6">
                <div className="flex justify-center">
                  <AnimatedButton
                    name={"Forget incremental gains - think exponential."}
                    color="white"
                  />
                </div>
                <h1 className="heading-dark text-center space-y-6 xs:space-y-8">
                  Scale Your Business, <br /> <Cover>Good to Mighty?</Cover>
                </h1>
              </div>
              <div className="flex justify-center">
                <Button name="Let’s talk!" />
              </div>
            </div>
          </div>
        </AnimatedWrapper>
      </BackgroundBeamsWithCollision>
    </div>
  );
}

export default HeroBanner;
