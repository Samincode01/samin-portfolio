import AccentText from "@/components/ui/AccentText";

export default function SectionHeading({ id, prefix, accent, as = "h2" }) {
  const Tag = as;
  return (
    <Tag id={id} className="section-heading">
      {prefix} <AccentText>{accent}</AccentText>
    </Tag>
  );
}
