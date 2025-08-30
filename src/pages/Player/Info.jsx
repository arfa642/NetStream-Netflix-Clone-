import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Link import
import bai from '../../pics/assets/back_arrow_icon.png'; // ✅ back icon import

const Info = () => {
  return (
    <div className="p-4 text-gray-200">
   
      <div className="flex items-center mb-4">
        <Link to={'/'}>
          <img
            src={bai}
            alt="back"
            className="w-8 h-8 sm:w-10 sm:h-10 mr-4 cursor-pointer hover:scale-110 transition"
          />
        </Link>
      </div>

    
      <div className="p-4 sm:p-6 max-w-4xl mx-auto bg-[#111111]/70 rounded-lg">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center sm:text-left">
          More Info: Wednesday
        </h1>

        <section>
          <h2 className="text-lg sm:text-xl font-semibold mt-4 mb-2">Introduction</h2>
          <p className="text-sm sm:text-base leading-relaxed">
            <em>Wednesday</em> is a supernatural mystery-comedy series released on Netflix in 2022.
            Created by Alfred Gough and Miles Millar, with direction from Tim Burton, the show focuses
            on the iconic character Wednesday Addams from <em>The Addams Family</em>. Starring Jenna Ortega,
            the series quickly became one of the most popular Netflix releases worldwide.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-semibold mt-4 mb-2">Plot Overview</h2>
          <p className="text-sm sm:text-base leading-relaxed">
            The story follows Wednesday Addams after she is expelled from her school and enrolled at
            <strong> Nevermore Academy</strong>, a boarding school for supernatural outcasts.
            There, she discovers her psychic abilities while investigating a series of murders linked to a
            monster terrorizing the nearby town. Alongside this, she uncovers secrets about her family’s past
            and learns to form unlikely friendships.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-semibold mt-4 mb-2">Main Characters</h2>
          <ul className="list-disc list-inside space-y-1 text-sm sm:text-base">
            <li>
              <strong>Wednesday Addams (Jenna Ortega):</strong> The witty, gothic protagonist with psychic visions.
            </li>
            <li>
              <strong>Enid Sinclair (Emma Myers):</strong> Wednesday’s bright and cheerful werewolf roommate.
            </li>
            <li>
              <strong>Morticia & Gomez Addams:</strong> Wednesday’s parents, whose legacy affects her time at Nevermore.
            </li>
            <li>
              <strong>Thing:</strong> The loyal disembodied hand who supports Wednesday in her investigations.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-semibold mt-4 mb-2">Themes & Style</h2>
          <p className="text-sm sm:text-base leading-relaxed">
            The series explores individuality, family heritage, trust, and the outsider experience.
            Visually, it carries Tim Burton’s gothic touch — with dark settings, moody cinematography,
            and contrasting costumes (like Wednesday’s black attire against Enid’s colorful outfits).
            The soundtrack adds to the suspense and emotional depth.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-semibold mt-4 mb-2">Reception & Impact</h2>
          <p className="text-sm sm:text-base leading-relaxed">
            <em>Wednesday</em> received massive global attention, praised for Jenna Ortega’s performance and
            its gothic yet modern storytelling. The famous Wednesday dance scene went viral on TikTok,
            boosting the series’ popularity among younger audiences. It resonates with viewers who feel
            like outsiders, sending the message that uniqueness is a strength.
          </p>
        </section>

        <section>
          <h2 className="text-lg sm:text-xl font-semibold mt-4 mb-2">Conclusion</h2>
          <p className="text-sm sm:text-base leading-relaxed">
            Overall, <em>Wednesday</em> successfully reimagines an iconic character for a new generation.
            With its blend of mystery, dark comedy, and coming-of-age elements, it stands out as one of
            Netflix’s most impactful shows, proving that being different is something to celebrate.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Info;
