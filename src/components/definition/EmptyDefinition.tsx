interface EmptyDefinitionProps {
  word: string;
  isNetworkError?: boolean;
}

export function EmptyDefinition({ word, isNetworkError }: EmptyDefinitionProps) {
  return (
    <div className="p-5 flex flex-col items-center justify-center gap-3 text-center py-12">
      <span className="text-3xl">📖</span>
      <p className="text-sm font-medium text-foreground">
        {isNetworkError ? "Connection error" : `No definition found`}
      </p>
      <p className="text-xs text-muted-foreground">
        {isNetworkError
          ? "Check your connection and try again."
          : `"${word}" isn't in the dictionary yet.`}
      </p>
    </div>
  );
}
