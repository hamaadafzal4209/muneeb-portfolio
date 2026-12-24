export function Stats({ experience = false }: { experience?: boolean }) {
  const stats = [
    ["3+", experience ? "Years of Design Experience" : "Years of Experience"],
    ["40+", "Projects Delivered"],
    experience ? ["5", "Companies Worked With"] : ["100%", "Client Satisfaction"],
  ];

  return (
    <div className="reveal-stagger grid gap-5 sm:grid-cols-3 sm:gap-8">
      {stats.map(([value, label], i) => (
        <div key={label} className={`${experience ? `rounded-3xl p-7 sm:p-9 ${i === 1 ? "bg-night text-white" : "bg-soft"}` : "border-t border-current/55 pt-5"} reveal`}>
          <p className={`font-extra text-[clamp(3rem,9vw,7.5rem)] leading-none ${i !== 1 && !(experience && i === 2) ? "text-blue" : ""}`}>{value}</p>
          <p className={`mt-3 font-jakarta-semibold text-xs font-semibold tracking-widest uppercase ${experience && i === 1 ? "text-[#c4c5c8]" : "text-muted"}`}>{label}</p>
        </div>
      ))}
    </div>
  );
}
