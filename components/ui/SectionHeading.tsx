import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const Heading = as;
  return (
    <Container
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <div className={cn("mb-4", align === "center" && "flex justify-center")}>
          <Badge>{eyebrow}</Badge>
        </div>
      ) : null}
      <Heading className="font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </Container>
  );
}
