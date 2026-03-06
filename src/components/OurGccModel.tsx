"use client";

import dynamic from "next/dynamic";
import { ShootingStars } from "./ui/ShootingStars";
import { StarsBackground } from "./ui/StarsBackground";
import { fadeInUp } from "./ui/Variants";

const AnimatedButton = dynamic(() => import("@/components/ui/AnimatedButton"), {
  ssr: true,
});
const Button = dynamic(() => import("@/components/ui/Button"), {
  ssr: true,
});
const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);

// const Detailscard = ({ item }) => {
//   return (
//     <AnimatedWrapper
//       variant={fadeInUp(0.3)}
//       className="bg-white/10 rounded-xl p-6 flex flex-col gap-6 justify-between"
//     >
//       <div className="space-y-5">
//         <h3 className="sub-heading-white">{item?.title}</h3>
//         <div className="space-y-2">
//           <p className="body-text-white-normal">{item?.description}</p>
//           <ul className="list-disc pl-5 space-y-2">
//             {item?.list?.map((listItem, index) => (
//               <li key={index} className="body-text-white-normal">
//                 {listItem}
//               </li>
//             ))}
//           </ul>
//           <p className="body-text-white-normal">{item?.footnote}</p>
//         </div>
//       </div>
//       {item?.link && (
//         <Button
//           name="Learn More"
//           background="white"
//           text="black"
//           href={item?.link}
//         />
//       )}
//     </AnimatedWrapper>
//   );
// };

function OurGccModel({ title, description, btnName, data }) {
  const topThree = data.slice(0, 3);
  const bottomTwo = data.slice(3);

  return (
    <div className="bg-black py-14 relative overflow-hidden">
      <div className="container mx-auto space-y-5 sm:space-y-10 px-4">
        <AnimatedWrapper variant={fadeInUp(0.3)}>
          <div className="space-y-5 sm:space-y-10">
            <AnimatedButton name={btnName} color="bg-white" />
            <h2 className="heading-white">{title}</h2>
            <p className="body-text-white-normal">{description}</p>
          </div>
        </AnimatedWrapper>
        <div className="bg-black text-white space-y-6">
          {/* 3 Columns layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topThree.map((item, index) => (
              <AnimatedWrapper
                variant={fadeInUp(0.3)}
                key={index}
                className={`bg-white/10 rounded-xl p-6 flex flex-col gap-6 justify-between ${
                  index === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="space-y-5">
                  <h3 className="sub-heading-white">{item?.title}</h3>
                  <div className="space-y-2">
                    <p className="body-text-white-normal">
                      {item?.description}
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      {item?.list?.map((listItem, index) => (
                        <li key={index} className="body-text-white-normal">
                          {listItem}
                        </li>
                      ))}
                    </ul>
                    <p className="body-text-white-normal">{item?.footnote}</p>
                  </div>
                </div>
                {item?.link && (
                  <Button
                    name="Learn More"
                    background="white"
                    text="black"
                    href={item?.link}
                  />
                )}
              </AnimatedWrapper>
            ))}
          </div>

          {/* Bottom 2 Columns layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bottomTwo.map((item, index) => (
              <AnimatedWrapper
                variant={fadeInUp(0.3)}
                key={index}
                className="bg-white/10 rounded-xl p-6 flex flex-col gap-6 justify-between"
              >
                <div className="space-y-5">
                  <h3 className="sub-heading-white">{item?.title}</h3>
                  <div className="space-y-2">
                    <p className="body-text-white-normal">
                      {item?.description}
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      {item?.list?.map((listItem, index) => (
                        <li key={index} className="body-text-white-normal">
                          {listItem}
                        </li>
                      ))}
                    </ul>
                    <p className="body-text-white-normal">{item?.footnote}</p>
                  </div>
                </div>
                {item?.link && (
                  <Button
                    name="Learn More"
                    background="white"
                    text="black"
                    href={item?.link}
                  />
                )}
              </AnimatedWrapper>
            ))}
          </div>
        </div>
        <ShootingStars />
        <StarsBackground />
      </div>
    </div>
  );
}

export default OurGccModel;
