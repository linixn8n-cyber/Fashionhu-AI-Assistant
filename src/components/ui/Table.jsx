export default function Table({ columns, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-blush">
            {columns.map((col) => (
              <th
                key={col}
                className="py-3 px-4 text-xs font-semibold uppercase tracking-wide text-ink-soft whitespace-nowrap"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Tr({ children, className = "" }) {
  return (
    <tr className={`border-b border-blush/60 hover:bg-blush/30 transition-colors ${className}`}>
      {children}
    </tr>
  );
}

export function Td({ children, className = "" }) {
  return <td className={`py-3 px-4 text-sm text-ink align-middle ${className}`}>{children}</td>;
}
