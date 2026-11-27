
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold">
          CricketVision AI
        </h1>

        <p className="text-slate-400 mt-2">
          Live Cricket Performance Analysis System
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10">
          {[
            "Bowling Speed",
            "Arm Speed",
            "Run-up Speed",
            "Release Point",
            "Landing Speed",
            "Biomechanics",
          ].map((item) => (
            <div
              key={item}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6"
            >
              <h2 className="font-semibold">{item}</h2>
              <p className="text-slate-500 mt-3 text-sm">
                Awaiting camera integration
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold">
            Camera Status
          </h2>
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <div className="bg-slate-800 rounded-lg p-5">
              Camera 1 — Side View
              <p className="text-yellow-400 mt-2 text-sm">
                Not connected
              </p>
            </div>

            <div className="bg-slate-800 rounded-lg p-5">
              Camera 2 — Front View
              <p className="text-yellow-400 mt-2 text-sm">
                Not connected
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
