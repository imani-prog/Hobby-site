import places1 from "../assets/places.jpeg";
import places2 from "../assets/places2.jpeg";

function Place() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 font-serif">

      {/* Page heading */}
      <h1 className="text-3xl sm:text-5xl font-bold text-blue-700 mb-2">
        My Favorite Place: The Beach
      </h1>
      <p className="text-base sm:text-lg text-gray-500 italic mb-5 sm:mb-6">
        Where the land meets the sea and time stands still.
      </p>

      {/* Hero image */}
      <img
        src={places1}
        alt="Tropical beach with clear blue water"
        className="w-full rounded-xl mb-5 sm:mb-6 shadow-lg"
      />

      {/* Introduction */}
      <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-4">
        There is something deeply restorative about standing at the edge of the ocean. The rhythmic
        crash of waves, the salty breeze brushing your face, and the endless horizon stretching out
        before you — the beach is a place where stress simply dissolves.
      </p>
      <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
        My favourite beach is a quiet cove that most tourists never find. Soft white sand, clear
        turquoise water, and the occasional call of a seabird are its only features — and honestly,
        that is everything.
      </p>

      {/* Things I love - unordered */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        What Makes the Beach Special
      </h2>
      <ul className="list-disc list-inside text-gray-700 text-sm sm:text-base leading-loose space-y-1 mb-6">
        <li>The calming sound of waves crashing on the shore</li>
        <li>Stunning golden-hour sunsets that paint the sky</li>
        <li>Rich marine life visible through crystal-clear water</li>
        <li>The sense of freedom that only open water can give</li>
        <li>Stargazing with zero light pollution on clear nights</li>
      </ul>

      {/* Second image */}
      <img
        src={places2}
        alt="Sunset over the ocean"
        className="w-full rounded-xl my-5 sm:my-6 shadow-lg"
      />

      {/* Perfect beach day - ordered */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        My Perfect Beach Day — Step by Step
      </h2>
      <ol className="list-decimal list-inside text-gray-700 text-sm sm:text-base leading-loose space-y-1 mb-6">
        <li>Arrive early to claim a peaceful spot before the crowds</li>
        <li>Set up a hammock between two palm trees</li>
        <li>Swim in the morning when the water is warmest and calmest</li>
        <li>Read a book in the shade during peak afternoon sun</li>
        <li>Walk along the shoreline and look for interesting shells</li>
        <li>Photograph the sunset from the water's edge</li>
        <li>End the day with a beachside meal of fresh seafood</li>
      </ol>

      {/* Styled highlight */}
      <p className="bg-blue-100 border border-blue-300 rounded-lg px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-blue-900 my-5 sm:my-6">
        <strong>Did You Know?</strong> The ocean covers over{" "}
        <span className="text-blue-700 font-bold text-base sm:text-lg">70%</span>{" "}
        of the Earth's surface and contains 97% of all water on our planet.
        Every beach is a doorway into that vast, mysterious world.
      </p>

      {/* Clickable links */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        Plan Your Beach Visit
      </h2>
      <ul className="space-y-2 text-sm sm:text-base">
        <li>
          <a
            href="https://www.tripadvisor.com/Beaches"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            TripAdvisor – Best Beaches
          </a>
          {" "}- Discover top-rated beaches worldwide
        </li>
        <li>
          <a
            href="https://www.surfertoday.com/surfing/surf-spot-finder"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            Surf Spot Finder
          </a>
          {" "}- Find the perfect wave near you
        </li>
        <li>
          <a
            href="https://oceanservice.noaa.gov/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            NOAA Ocean Service
          </a>
          {" "}- Learn about ocean science and conservation
        </li>
      </ul>

    </div>
  );
}

export default Place;