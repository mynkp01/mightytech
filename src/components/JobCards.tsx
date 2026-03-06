"use client";

import { jobData } from "@/data/CommanData";
import dynamic from "next/dynamic";
import Button from "./ui/Button";
import { fadeInUp } from "./ui/Variants";
import { Tabs } from "./ui/tabs";
const AnimatedWrapper = dynamic(
  () => import("@/components/ui/AnimatedWrapper"),
  {
    ssr: true,
  }
);

const commonTabs = [
  "View All",
  "Development",
  "Designing",
  "Marketing",
  "Customer Service",
  "Operations",
  "Finance",
  "Management",
];

const dataTab = commonTabs.map((tab) => {
  const tabKey = tab.toLowerCase().replaceAll(" ", "");

  const filteredJobs =
    tab === "View All"
      ? jobData
      : jobData.filter((job) => job.category === tab);

  return {
    tabname: tab,
    value: tabKey,
    content: (
      <div className="space-y-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((item, idx) => (
            <AnimatedWrapper
              key={idx}
              variant={fadeInUp(0.3 + idx * 0.1)}
              className="bg-black/5 p-6 rounded-xl flex flex-col sm:flex-row justify-between gap-4 shadow-sm"
            >
              <div className="space-y-3">
                <h3 className="sub-heading-dark">{item.title}</h3>
                <p className="text-500">{item.description}</p>
                <div className="flex gap-3 text-500 flex-wrap">
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full border border-black/70">
                    {item.experiance}
                  </span>
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full border border-black/70">
                    {item.time}
                  </span>
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full border border-black/70">
                    {item.location}
                  </span>
                </div>
              </div>
              <Button name="Apply" />
            </AnimatedWrapper>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No jobs found in this category.
          </p>
        )}
      </div>
    ),
  };
});

export default function JobCards() {
  return (
    <div className="space-y-5 sm:space-y-10">
      {/* Filter Buttons */}
      <AnimatedWrapper variant={fadeInUp(0.3)}>
        <Tabs tabs={dataTab} />
      </AnimatedWrapper>
    </div>
  );
}
