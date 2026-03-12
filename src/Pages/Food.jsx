import pizza1 from "../assets/pizza.jpeg";
import pizza2 from "../assets/pizza2.jpeg";

function Food() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 font-sans">

      {/* Page heading */}
      <h1 className="text-3xl sm:text-5xl font-bold text-blue-700 mb-2">
        My Favorite Food: Pizza
      </h1>
      <p className="text-base sm:text-lg text-gray-500 italic mb-5 sm:mb-6">
        A slice of happiness in every bite.
      </p>

      {/* Hero image */}
      <img
        src={pizza1}
        alt="Freshly baked pizza"
        className="w-full rounded-xl mb-5 sm:mb-6 shadow-lg"
      />

      {/* Introduction */}
      <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-4">
        Pizza is one of the most beloved foods on the planet, enjoyed by billions of people across
        every culture and continent. Its magic lies in its simplicity — a crispy crust, a rich
        tomato base, melted cheese, and an endless array of toppings that can be mixed and matched
        to suit any palate.
      </p>
      <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
        Whether it is a thin Neapolitan slice fresh from a wood-fired oven in Naples or a thick,
        loaded deep-dish from Chicago, every style of pizza tells a different story.
      </p>

      {/* Favourite toppings - unordered */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        My Favourite Toppings
      </h2>
      <ul className="list-disc list-inside text-gray-700 text-sm sm:text-base leading-loose space-y-1 mb-6">
        <li>Extra mozzarella cheese</li>
        <li>Spicy pepperoni</li>
        <li>Roasted red peppers</li>
        <li>Caramelised onions</li>
        <li>Fresh basil leaves</li>
        <li>A drizzle of truffle oil</li>
      </ul>

      {/* Second image */}
      <img
        src={pizza2}
        alt="Pizza being prepared"
        className="w-full rounded-xl my-5 sm:my-6 shadow-lg"
      />

      {/* How to make it - ordered */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        How to Make a Classic Margherita Pizza
      </h2>
      <ol className="list-decimal list-inside text-gray-700 text-sm sm:text-base leading-loose space-y-1 mb-6">
        <li>Mix flour, yeast, salt, and warm water to form a smooth dough</li>
        <li>Knead for 10 minutes, then let it rise for at least 1 hour</li>
        <li>Roll the dough into a round base, about 30 cm wide</li>
        <li>Spread crushed San Marzano tomatoes evenly over the base</li>
        <li>Tear fresh mozzarella and scatter over the sauce</li>
        <li>Bake at the highest oven temperature for 8–10 minutes</li>
        <li>Top with fresh basil and a drizzle of olive oil before serving</li>
      </ol>

      {/* Fun fact styled text */}
      <p className="bg-blue-100 border border-blue-300 rounded-lg px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-green-900 my-5 sm:my-6">
        <strong>Fun Fact:</strong> Approximately{" "}
        <span className="text-blue-700 font-bold text-base sm:text-lg">5 billion</span> pizzas
        are sold worldwide every year — that is roughly 650 million kilograms of cheese!
      </p>

      {/* Clickable links */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        Explore Pizza Further
      </h2>
      <ul className="space-y-2 text-sm sm:text-base">
        <li>
          <a
            href="https://www.seriouseats.com/the-pizza-lab"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            The Pizza Lab – Serious Eats
          </a>
          {" "}- Deep-dive science and technique behind perfect pizza
        </li>
        <li>
          <a
            href="https://www.pizzamakersforum.com/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            Pizza Makers Forum
          </a>
          {" "}- Community of home and professional pizza makers
        </li>
        <li>
          <a
            href="https://en.wikipedia.org/wiki/Pizza"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            Pizza – Wikipedia
          </a>
          {" "}- History and varieties of pizza around the world
        </li>
      </ul>

    </div>
  );
}

export default Food;