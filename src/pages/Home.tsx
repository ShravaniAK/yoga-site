import { Link } from 'react-router-dom'

const highlights = [
  { title: 'All levels welcome', body: 'From your first class to your thousandth, there is a spot for you.' },
  { title: 'Small classes', body: 'No more than 15 people per class, so teachers can help everyone.' },
  { title: 'First week free', body: 'Try unlimited classes for seven days before you commit.' },
]

export default function Home() {
  return (
    <>
      <title>Lotus Flow Yoga</title>
      <section className="bg-teal-50">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Yoga for every body</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600">
            A calm, friendly studio in the heart of Austin with classes seven days a week.
          </p>
          <Link
            to="/classes"
            className="mt-10 inline-block rounded-full bg-teal-700 px-6 py-3 text-sm font-medium text-white hover:bg-teal-800"
          >
            See the schedule
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-20 sm:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-stone-600">{item.body}</p>
          </div>
        ))}
      </section>
    </>
  )
}
