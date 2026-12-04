import Image from "next/image";

export default function CohortLogos() {
  return (
    <div className="cohort-logos">
      <Image src="/brand/masterclass-executive.png" alt="MasterClass Executive" width={440} height={150} priority />
      <span aria-hidden="true">×</span>
      <Image src="/brand/chicago-booth.png" alt="The University of Chicago Booth School of Business" width={810} height={205} priority />
    </div>
  );
}
