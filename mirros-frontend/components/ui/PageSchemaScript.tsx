interface PageSchemaScriptProps {
  schema?: Record<string, unknown> | unknown[] | null;
}

export function PageSchemaScript({ schema }: PageSchemaScriptProps) {
  if (!schema) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

