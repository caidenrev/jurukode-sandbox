export interface JsonLdScriptProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Renders structured Schema.org JSON-LD safely in SSR HTML.
 */
export function JsonLdScript({ data }: JsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
