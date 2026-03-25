export const DEFAULT_CODE = `export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Hello Playground
        </h1>
        <p className="text-white/80 mb-6">Edit this code to see live changes</p>
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-xl hover:scale-105 transition-transform shadow-lg"
        >
          Count: {count}
        </button>
      </div>
    </div>
  )
}`
