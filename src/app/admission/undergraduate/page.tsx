"use client";

import UndergraduateAdmissionsHero from "@/components/admission/UndergraduateAdmissionsHero";
import AdmissionNotice2026 from "@/components/admission/AdmissionNotice2026";
import SchoolsRequirements from "@/components/admission/undergraduate-requirement";
import under from "@/asserts/nigerian-british-school-2-560x560.png";
import { useRouter } from "next/navigation";

export default function Undergraduate() {
  const router = useRouter();

  return (
    <>
      <main className="w-full ">
        <UndergraduateAdmissionsHero
          backgroundImage={under.src}
          mainHeading="Undergraduate Admissions"
          subheading="2026/2027 admission is open. Begin your academic journey with us."
          primaryButtonText="Apply Now"
          primaryButtonAction={() => router.push("https://application.nbu.edu.ng/")}
          secondaryButtonText="Admission Notice"
          secondaryButtonAction={() => router.push("#admission-notice")}
        />
        <AdmissionNotice2026 />
        <SchoolsRequirements />
      </main>
    </>
  );
}
