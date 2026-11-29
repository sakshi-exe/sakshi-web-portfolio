const languages = [
  { label: "Python", value: 32 },
  { label: "JavaScript", value: 24 },
  { label: "TypeScript", value: 18 },
  { label: "C++", value: 12 },
  { label: "SQL", value: 8 },
];

export function Languages() {
  return (
    <div className="space-y-4">
      {languages.map((language) => (
        <div key={language.label} className="space-y-2">
          <div className="flex items-center justify-between text-sm text-[#4b5563]">
            <span>{language.label}</span>
            <span>{language.value}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#e5e7eb]">
            <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-dark)]" style={{ width: `${language.value}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
