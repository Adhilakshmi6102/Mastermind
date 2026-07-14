import Link from "next/link";
import { buttonClasses } from "@/lib/button";

type CommonProps = {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  /** Declarative analytics action tracked by SiteAnalytics. */
  dataAnalytics?: string;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = buttonClasses(variant, size, className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, dataAnalytics } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          data-analytics={dataAnalytics}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} data-analytics={dataAnalytics}>
        {children}
      </Link>
    );
  }

  // Strip custom props that are not valid native button attributes
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
