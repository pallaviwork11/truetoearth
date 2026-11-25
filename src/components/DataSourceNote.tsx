// Shared analytics source attribution: one place for the wording, the link and the link style.

export const REPORT_URL = "https://datastudio.google.com/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce";
export const DATASET_URL = "https://www.data.gouv.fr/datasets/affichage-environnemental-des-vetements";
export const EMBED_URL = "https://lookerstudio.google.com/embed/reporting/473191e7-5e73-4b1e-8781-d0db1a2d0cce/page/p_as8ffu3k9d";

export const linkCls = "underline decoration-border underline-offset-2 transition-colors hover:text-primary";

export function CreditLine() {
  return (
    <p className="text-center text-sm italic text-[#C86542]">
      Love to every brand here. Thank you for choosing better, together.{" "}
      <span className="text-[#869176]">♡</span>
    </p>
  );
}

export function DataSourceNote() {
  return (
    <>
      Source: Ministère de la Transition écologique,{" "}
      <a href={DATASET_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
        data.gouv.fr
      </a>
      , updated 9 November 2026. Figures are declared by brands; stage values and levels are True to Earth's own
      calculations, not the official environmental cost.
    </>
  );
}
