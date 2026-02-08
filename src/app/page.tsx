export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-bold mb-4">
          My Beautiful Portfolio
        </h1>
        <p className="text-gray-400">
          Next.js + Tailwind CSS Single Page Portfolio
        </p>
      </section>

      {/* MAIN IMAGE */}
      <section className="py-20 flex flex-col items-center">
        <h2 className="text-4xl mb-8">Featured Image</h2>

        <img
          src="https://picsum.photos/800/500"
          alt="main"
          className="rounded-[40px] shadow-2xl"
        />
      </section>

      {/* GALLERY */}
      <section className="py-20 text-center">
        <h2 className="text-4xl mb-10">Gallery</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">

          <img src="https://picsum.photos/400/300?1" className="rounded-3xl" />
          <img src="https://picsum.photos/400/300?2" className="rounded-3xl" />
          <img src="https://picsum.photos/400/300?3" className="rounded-3xl" />

        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 text-center px-6">
        <h2 className="text-4xl mb-6">About Me</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          I am learning web development using Next.js and Tailwind CSS.
          I love creating modern and beautiful designs.
        </p>
      </section>

      {/* SKILLS */}
      <section className="py-20 text-center">
        <h2 className="text-4xl mb-10">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-10">
          {["HTML","CSS","JavaScript","React","Next.js","Tailwind","TypeScript","UI Design"].map((skill)=>(
            <div key={skill} className="bg-gray-800 p-6 rounded-3xl">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-20 text-center">
        <h2 className="text-4xl mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6 px-10">
          <img src="https://picsum.photos/400/400?4" className="rounded-3xl" />
          <img src="https://picsum.photos/400/400?5" className="rounded-3xl" />
          <img src="https://picsum.photos/400/400?6" className="rounded-3xl" />
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 text-center">
        <button className="bg-white text-black px-8 py-4 rounded-full font-bold">
          Contact Me
        </button>
      </section>

    </main>
  );
}
