import camera1 from "../assets/camera1.webp";
import camera2 from "../assets/camera2.jpeg";

function Home() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 font-serif">

      {/* Page heading */}
      <h1 className="text-3xl sm:text-5xl font-bold text-blue-700 mb-2">
        My Favorite Hobby: Photography
      </h1>
      <p className="text-base sm:text-lg text-gray-500 italic mb-5 sm:mb-6">
        Freezing time, one click at a time.
      </p>

      {/* Hero image */}
      <img
        src={camera1}
        alt="Camera on a wooden table"
        className="w-full rounded-xl mb-5 sm:mb-6 shadow-lg"
      />

      {/* Introduction paragraphs */}
      <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-4">
        Photography is more than just pointing a camera and pressing a button — it is an art form
        that trains your eye to see the world differently. Every shadow, every ray of light, and
        every fleeting expression becomes a potential masterpiece waiting to be captured.
      </p>
      <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
        I picked up photography three years ago and have not put the camera down since. From misty
        mountain mornings to vibrant street markets, there is always something worth preserving.
      </p>

      {/* Subheading + unordered list */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        Why I Love Photography
      </h2>
      <ul className="list-disc list-inside text-gray-700 text-sm sm:text-base leading-loose space-y-1 mb-6">
        <li>Capturing memories that last a lifetime</li>
        <li>Exploring nature and discovering hidden beauty</li>
        <li>Creative expression without limits</li>
        <li>Connecting with people through storytelling</li>
        <li>Constantly learning new techniques and styles</li>
      </ul>

      {/* Second image */}
      <img
        src={camera2}
        alt="Photographer in nature"
        className="w-full rounded-xl my-5 sm:my-6 shadow-lg"
      />

      {/* Subheading + ordered list */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        How to Get Started in Photography
      </h2>
      <ol className="list-decimal list-inside text-gray-700 text-sm sm:text-base leading-loose space-y-1 mb-6">
        <li>Choose a beginner-friendly camera (mirrorless or DSLR)</li>
        <li>Learn the exposure triangle: aperture, shutter speed, and ISO</li>
        <li>Practice composing shots using the rule of thirds</li>
        <li>Shoot in RAW format for more editing flexibility</li>
        <li>Edit your photos with free tools like Darktable or RawTherapee</li>
        <li>Share your work and get feedback from the community</li>
      </ol>

      {/* Styled quote */}
      <blockquote className="border-l-4 border-blue-500 pl-4 my-5 sm:my-6 text-blue-900 italic text-base sm:text-xl">
        "Photography is the story I fail to put into words." — Destin Sparks
      </blockquote>

      {/* Clickable links */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-blue-800 mb-3">
        Useful Resources
      </h2>
      <ul className="space-y-2 text-sm sm:text-base">
        <li>
          <a
            href="https://www.digitalcameraworld.com/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            Digital Camera World
          </a>
          {" "}- Reviews, tutorials, and photography news
        </li>
        <li>
          <a
            href="https://unsplash.com/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            Unsplash
          </a>
          {" "}- Free high-resolution photos for inspiration
        </li>
        <li>
          <a
            href="https://www.flickr.com/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline font-bold hover:text-blue-800"
          >
            Flickr
          </a>
          {" "}- Share and discover photography from around the world
        </li>
      </ul>

    </div>
  );
}

export default Home;