function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 bg-slate-950 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
          Experience
        </h2>

        {/* Big container */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 grid lg:grid-cols-[2fr_1fr] gap-8 items-center">
          {/* Left: experience text */}
          <div>
            <p className="text-cyan-400">June to December 2026</p>

            <h3 className="text-2xl font-bold mt-2">
              System Rollout, Unilever Cambodia
            </h3>

            <ul className="list-disc pl-5 mt-6 space-y-3 text-slate-400 leading-7">
              <li>Trained users on the system, on both mobile and web.</li>
              <li>Supported users in the field and remotely.</li>
              <li>Worked with global developers.</li>
            </ul>
          </div>

          {/* Right: two small containers */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {/* 6 months */}
            <div className="bg-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
              <p className="text-5xl font-bold text-blue-400">6</p>
              <p className="text-slate-400 mt-3 text-sm uppercase">
                Months Experience
              </p>
            </div>

            {/* Logo */}
            <div className="bg-slate-800 rounded-3xl p-6 flex items-center justify-center">
              <img
                src="/unilever.png"
                alt="Unilever logo"
                width="112"
                height="112"
                loading="lazy"
                className="w-28 h-28 rounded-2xl bg-white p-2 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;