import { STACK_ICONS } from "../../data/stackIcons";

/** A project's tools as small monochrome marks with their names; tools without a mark show the name alone. */
export function StackList({ tools }) {
  return (
    <ul className="tools" aria-label="Built with">
      {tools.map((tool) => {
        const path = STACK_ICONS[tool.toLowerCase()];
        return (
          <li key={tool}>
            {path && (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={path} />
              </svg>
            )}
            {tool}
          </li>
        );
      })}
    </ul>
  );
}
