import AcmCard from "@/components/acm-card";
import acms from "@/constants/apis";

export default function page() {
  return (
    <div className="w-full grid md:gap-6">
      {Object.values(acms).map((acm) => (
        <AcmCard key={acm.name} acm={acm} />
      ))}
    </div>
  );
}
