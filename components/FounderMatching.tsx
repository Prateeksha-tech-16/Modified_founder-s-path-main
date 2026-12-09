
import React, { useMemo, useState } from 'react';
import { useAppData } from '../context/DataContext';

const expertiseOptions = [
  'Technology and Engineering',
  'AI and Machine Learning',
  'Product Development',
  'Business Strategy',
  'Marketing and Branding',
  'Sales and Growth',
  'Finance and Investment',
  'Operations and Management',
  'E-commerce',
  'Leadership and Team Building',
  'Social Impact'
];

const expertiseKeywords: Record<string, string[]> = {
  'Technology and Engineering': ['technology', 'technical', 'engineering', 'software', 'developer', 'engineer', 'cto'],
  'AI and Machine Learning': ['ai', 'artificial intelligence', 'machine learning', 'automation', 'data'],
  'Product Development': ['product', 'development', 'design', 'innovation', 'building'],
  'Business Strategy': ['business', 'strategy', 'ceo', 'founder', 'vision', 'planning'],
  'Marketing and Branding': ['marketing', 'brand', 'advertising', 'campaign', 'content'],
  'Sales and Growth': ['sales', 'growth', 'revenue', 'customer', 'acquisition'],
  'Finance and Investment': ['finance', 'investment', 'funding', 'investor', 'capital'],
  'Operations and Management': ['operations', 'management', 'execution', 'process', 'scaling'],
  'E-commerce': ['ecommerce', 'e-commerce', 'retail', 'commerce', 'marketplace'],
  'Leadership and Team Building': ['leadership', 'team', 'culture', 'people', 'management'],
  'Social Impact': ['social', 'impact', 'sustainability', 'community', 'education']
};

const roleOptions = [
  'Any Role',
  'Technical Founder',
  'Business Founder',
  'Marketing Founder',
  'Product Leader',
  'Investor'
];

const roleKeywords: Record<string, string[]> = {
  'Technical Founder': ['cto', 'technical', 'technology', 'engineer', 'developer'],
  'Business Founder': ['ceo', 'founder', 'business', 'strategy', 'operations'],
  'Marketing Founder': ['marketing', 'growth', 'sales', 'brand'],
  'Product Leader': ['product', 'design', 'innovation'],
  Investor: ['investor', 'investment', 'venture capital', 'finance']
};

export const FounderMatching: React.FC = () => {
  const { founders } = useAppData();

  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);
  const [preferredRole, setPreferredRole] = useState('Any Role');
  const [searchText, setSearchText] = useState('');
  const [showResults, setShowResults] = useState(false);

  const toggleExpertise = (item: string) => {
    setSelectedExpertise((previous) =>
      previous.includes(item)
        ? previous.filter((value) => value !== item)
        : [...previous, item]
    );
    setShowResults(false);
  };

  const matchedFounders = useMemo(() => {
    const founderList = founders ?? [];

    return founderList.map((founder) => {
      const profileText = [
        founder.name,
        founder.role,
        founder.bio,
        founder.education?.join(' '),
        founder.earlyCareer?.join(' '),
        founder.careerTimeline?.join(' '),
        founder.keyTransformation,
        founder.leadershipStyle,
        founder.strengths?.join(' '),
        founder.keySuccessFactor,
        founder.lessonsForFounders?.join(' '),
        founder.modernFocus2026,
        founder.awardsRecognition?.join(' ')
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      let score = 0;
      const matchedSkills: string[] = [];

      selectedExpertise.forEach((expertise) => {
        const keywords = expertiseKeywords[expertise] ?? [];

        if (keywords.some((word) => profileText.includes(word))) {
          score += 2;
          matchedSkills.push(expertise);
        }
      });

      if (preferredRole !== 'Any Role') {
        const keywords = roleKeywords[preferredRole] ?? [];

        if (keywords.some((word) => String(founder.role ?? '').toLowerCase().includes(word))) {
          score += 3;
        }
      } else {
        score += 1;
      }

      if (searchText.trim()) {
        const query = searchText.toLowerCase().trim();

        if (profileText.includes(query)) {
          score += 2;
        }
      }

      return {
        founder,
        score,
        matchedSkills
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  }, [founders, selectedExpertise, preferredRole, searchText]);

  const handleReset = () => {
    setSelectedExpertise([]);
    setPreferredRole('Any Role');
    setSearchText('');
    setShowResults(false);
  };

  const selectClass =
    'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-600';

  return (
    <div className="space-y-6 pb-10">

      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-stone-800">
          Find Your Founder Match
        </h2>

        <p className="text-sm text-stone-500 mt-2">
          Discover founders whose backgrounds, skills and professional
          experience align with your interests.
        </p>

        <div className="mt-6">
          <label className="block text-sm font-semibold text-stone-700 mb-3">
            1. Select your areas of interest
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {expertiseOptions.map((item) => (
              <label
                key={item}
                className={`flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition ${
                  selectedExpertise.includes(item)
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-stone-200 hover:bg-stone-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedExpertise.includes(item)}
                  onChange={() => toggleExpertise(item)}
                  className="accent-emerald-700"
                />
                <span className="text-sm text-stone-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-semibold text-stone-700 mb-2">
            2. Which professional role interests you?
          </label>

          <select
            value={preferredRole}
            onChange={(e) => {
              setPreferredRole(e.target.value);
              setShowResults(false);
            }}
            className={selectClass}
          >
            {roleOptions.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-semibold text-stone-700 mb-2">
            3. Any specific skill or topic? (Optional)
          </label>

          <input
            type="text"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setShowResults(false);
            }}
            placeholder="Example: fundraising, leadership, AI..."
            className={selectClass}
          />
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={() => setShowResults(true)}
            className="rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 text-sm font-semibold"
          >
            Find My Matches
          </button>

          <button
            onClick={handleReset}
            className="rounded-xl border border-stone-300 text-stone-700 px-6 py-3 text-sm font-semibold hover:bg-stone-50"
          >
            Reset Quiz
          </button>
        </div>
      </div>

      {showResults && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-stone-800">
              Your Founder Matches
            </h3>
            <p className="text-sm text-stone-500 mt-1">
              {matchedFounders.length} relevant founder profiles found.
            </p>
          </div>

          {matchedFounders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedFounders.map(({ founder, score, matchedSkills }) => (
                <div
                  key={founder.id}
                  className="bg-white border border-stone-200 rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-lg font-bold text-stone-800">
                        {founder.name}
                      </h4>
                      <p className="text-sm text-stone-500 mt-1">
                        {founder.role || 'Founder'}
                      </p>
                    </div>

                    <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full px-3 py-1">
                      {score >= 6 ? 'Strong Match' : 'Relevant Match'}
                    </span>
                  </div>

                  {founder.bio && (
                    <p className="text-sm text-stone-600 mt-4 line-clamp-3">
                      {founder.bio}
                    </p>
                  )}

                  {matchedSkills.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-semibold text-stone-500 mb-2">
                        Matching expertise
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs bg-stone-100 text-stone-700 rounded-full px-3 py-1"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {founder.strengths && founder.strengths.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-semibold text-stone-500 mb-2">
                        Key strengths
                      </p>
                      <ul className="text-sm text-stone-600 list-disc pl-5 space-y-1">
                        {founder.strengths.slice(0, 3).map((strength, index) => (
                          <li key={index}>{strength}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {founder.leadershipStyle && (
                    <p className="text-sm text-stone-600 mt-4">
                      <strong>Leadership:</strong> {founder.leadershipStyle}
                    </p>
                  )}

                  {founder.lessonsForFounders && founder.lessonsForFounders.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-stone-100">
                      <p className="text-xs font-semibold text-stone-500 mb-1">
                        Lesson for founders
                      </p>
                      <p className="text-sm text-stone-600">
                        {founder.lessonsForFounders[0]}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <p className="text-xs text-stone-500">
                      Company ID: {founder.companyId || 'Not available'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-stone-200 rounded-2xl p-6 text-center">
              <p className="font-semibold text-stone-700">
                No matching founders found.
              </p>
              <p className="text-sm text-stone-500 mt-2">
                Try selecting different interests or removing the optional search term.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
