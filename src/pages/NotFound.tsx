import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center">
      <title>Page not found | Lotus Flow Yoga</title>
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <Link to="/" className="mt-6 inline-block text-teal-700 hover:underline">
        Back to home
      </Link>
    </div>
  )
}
