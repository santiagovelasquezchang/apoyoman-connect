import { Link } from "react-router-dom";

interface CtaBandProps {
  title: string;
  description: string;
  action: string;
  to?: string;
}

/** Closing call to action, set as a quiet band above the footer. */
export function CtaBand({ title, description, action, to = "/contact" }: CtaBandProps) {
  return (
    <section className="bg-stone">
      <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-8">
          <h2 className="text-[32px] md:text-[44px] text-primary">{title}</h2>
          <p className="mt-5 measure text-lg text-steel">{description}</p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Link to={to} className="btn-gold">
            {action}
          </Link>
        </div>
      </div>
    </section>
  );
}
