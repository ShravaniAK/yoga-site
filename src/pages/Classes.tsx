const classes = [
  { name: 'Morning Vinyasa', time: 'Mon / Wed / Fri, 7:00 AM', level: 'All levels' },
  { name: 'Gentle Flow', time: 'Tue / Thu, 9:30 AM', level: 'Beginner' },
  { name: 'Power Yoga', time: 'Mon / Thu, 6:00 PM', level: 'Intermediate' },
  { name: 'Restorative & Yin', time: 'Sun, 5:00 PM', level: 'All levels' },
]

export default function Classes() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <title>Classes | Lotus Flow Yoga</title>
      <h1 className="text-4xl font-bold tracking-tight">Classes</h1>
      <p className="mt-6 text-lg text-stone-600">Drop in to any class, no booking needed.</p>
      <ul className="mt-10 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
        {classes.map((c) => (
          <li key={c.name} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-stone-500">{c.time}</p>
            </div>
            <span className="text-sm font-medium text-teal-700">{c.level}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
