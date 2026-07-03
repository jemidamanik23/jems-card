interface FlashcardCollection {
  id: number;
  title: string;
  imageName: string;
}

const collections: FlashcardCollection[] = [
  { id: 1, title: "ANIMALS", imageName: "animals-bg.jpg" },
  { id: 2, title: "FLOWERS", imageName: "flowers-bg.jpg" },
  { id: 3, title: "OFFICE LIFE", imageName: "office-bg.jpg" },
  { id: 4, title: "SCHOOL", imageName: "school-bg.jpg" },
  { id: 5, title: "CITYSCAPE", imageName: "cityscape-bg.jpg" },
  { id: 6, title: "HOME", imageName: "home-bg.jpg" },
  { id: 7, title: "SUPERMARKET", imageName: "supermarket-bg.jpg" },
  { id: 8, title: "FOREST", imageName: "forest-bg.jpg" },
  { id: 9, title: "PEOPLE", imageName: "people-bg.jpg" },
  { id: 10, title: "FOREST", imageName: "forest-bg.jpg" },
  { id: 11, title: "Food", imageName: "food-bg.jpg" },
];

function Home() {
  return (
    <>
      <section className="relative w-full min-h-[65vh] md:min-h-[80vh] flex flex-col items-center justify-start md:justify-center pt-20 md:pt-0 bg-[url('/assets/m-welcome-background.png')] md:bg-[url('/assets/welcome-background.png')] bg-cover bg-center bg-no-repeat px-6 pb-16 text-center select-none">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#2c2a4a] tracking-tight leading-tight md:leading-snug max-w-3xl drop-shadow-sm">
            Hi, Welcome to{" "}
            <span className="text-[#6a4c93] inline-block">Jems Cards.</span>
            <br className="hidden md:block" /> Ready to be Expert of English?
            Lets play
          </h1>

          <button
            type="button"
            className="mt-8 md:mt-10 px-6 md:px-10 py-3 md:py-4 text-sm md:text-xl font-extrabold text-white bg-[#6a4c93] rounded-full shadow-lg shadow-[#6a4c93]/30 hover:bg-[#38153c] hover:shadow-xl hover:shadow-[#38153c]/40 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#6a4c93]/30"
          >
            Lets Play
          </button>
        </div>
      </section>

      <div className="w-full bg-[#f4f6f9] flex flex-col min-h-screen justify-between">
        <section className="max-w-6xl w-full mx-auto px-4 py-12 md:py-16 flex-grow">
          <h2 className="text-2xl md:text-3xl font-black text-[#2c2a4a] text-center mb-10 tracking-wide">
            Explore Our Flashcard Collections
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {collections.map((card) => (
              <div
                key={card.id}
                className="group relative aspect-[4/3] rounded-2xl bg-white p-2 shadow-md border border-gray-100 overflow-hidden cursor-pointer transition-all duration-500 ease-out transform hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#6a4c93]/20 hover:border-[#6a4c93]/30"
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={`/assets/${card.imageName}`}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/75" />
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <h3 className="text-xl md:text-2xl font-black tracking-wider text-white text-center select-none uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:scale-105">
                      {card.title}
                    </h3>
                  </div>
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="w-full bg-[#1c1221] border-t border-[#38153c]/30 text-gray-300 py-6 px-6 md:px-12 select-none">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-semibold tracking-wide">
            <div className="text-white font-black text-base hover:text-[#6a4c93] transition-colors duration-200">
              Jems Cards
            </div>
            <div className="text-gray-400 hover:text-white transition-colors duration-200">
              Profile Creator
            </div>
            <div className="text-gray-500 text-xs sm:text-sm">
              created at 2026
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Home;
