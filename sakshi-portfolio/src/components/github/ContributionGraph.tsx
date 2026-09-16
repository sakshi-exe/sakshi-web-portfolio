const contributionLevels = [0, 1, 2, 3, 4];

const rows = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 14 }, (_, col) => ({
    level: Math.floor(Math.random() * contributionLevels.length),
    key: `${row}-${col}`,
  })),
);

export function ContributionGraph() {
  return (
    <div className="grid gap-2">
      {rows.map((row) => (
        <div key={row[0].key} className="flex items-center gap-2">
          {row.map((cell) => (
            <span
              key={cell.key}
              className={`h-3 w-3 rounded-sm bg-slate-200 transition ${
                cell.level === 0
                  ? "bg-slate-200"
                  : cell.level === 1
                  ? "bg-[#bfdbfe]"
                  : cell.level === 2
                  ? "bg-[#93c5fd]"
                  : cell.level === 3
                  ? "bg-[#a78bfa]"
                  : "bg-[#7c3aed]"
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
