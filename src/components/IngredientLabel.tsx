interface IngredientLabelProps {
  ingredients: string[];
  highlight?: string[];
  compact?: boolean;
}

export default function IngredientLabel({ ingredients, highlight = [], compact = false }: IngredientLabelProps) {
  return (
    <p
      className={`font-mono text-ink-soft leading-relaxed ${
        compact ? "text-[11px]" : "text-xs"
      }`}
    >
      {ingredients.map((ing, i) => {
        const isHighlighted = highlight.some(
          (h) => h.toLowerCase() === ing.toLowerCase()
        );
        return (
          <span key={ing}>
            <span className={isHighlighted ? "text-clay font-medium" : ""}>
              {ing.toLowerCase()}
            </span>
            {i < ingredients.length - 1 ? ", " : ""}
          </span>
        );
      })}
    </p>
  );
}
