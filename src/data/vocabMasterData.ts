import { VocabItem } from '../types';

export const VOCAB_ITEMS: VocabItem[] = [
  {
    id: 'v-1', word: 'AUDACIOUS', type: 'Synonym',
    meaning: 'Showing a willingness to take surprisingly bold risks.',
    synonyms: ['Bold', 'Daring', 'Fearless', 'Intrepid'],
    antonyms: ['Timid', 'Cowardly', 'Cautious'],
    mnemonic: 'Audio + Bold = Someone who speaks out loudly and boldly without fear!',
    exampleSentence: 'The fighter pilot executed an audacious maneuver during the dogfight drill.'
  },
  {
    id: 'v-2', word: 'BENEVOLENT', type: 'Synonym',
    meaning: 'Well meaning, kindly, and charitable.',
    synonyms: ['Kindhearted', 'Generous', 'Altruistic', 'Magnanimous'],
    antonyms: ['Malevolent', 'Spiteful', 'Hostile', 'Cruel'],
    mnemonic: 'Bene = Good (Latin root). Benevolent = Wishing good for everyone.',
    exampleSentence: 'The officer was known for his benevolent treatment of junior cadets.'
  },
  {
    id: 'v-3', word: 'CANDID', type: 'Synonym',
    meaning: 'Truthful, straightforward, and frank.',
    synonyms: ['Frank', 'Outspoken', 'Sincere', 'Direct'],
    antonyms: ['Deceitful', 'Evasive', 'Secretive', 'Guarded'],
    mnemonic: 'Candid photo = Natural, untouched, true photo without posing!',
    exampleSentence: 'The Group Captain gave a candid review of the mission\'s success.'
  },
  {
    id: 'v-4', word: 'DELETERIOUS', type: 'Antonym',
    meaning: 'Causing harm or damage.',
    synonyms: ['Harmful', 'Damaging', 'Detrimental', 'Injurious'],
    antonyms: ['Beneficial', 'Helpful', 'Harmless', 'Salutary'],
    mnemonic: 'Delete + Serious = Something harmful that needs to be deleted immediately!',
    exampleSentence: 'Lack of sleep has a deleterious impact on cockpit reaction time.'
  },
  {
    id: 'v-5', word: 'EFFACE', type: 'One-Word',
    meaning: 'To wipe out, erase, or make insignificant.',
    synonyms: ['Erase', 'Obliterate', 'Destroy'],
    antonyms: ['Create', 'Preserve', 'Construct'],
    mnemonic: 'Erase + Face = Rubbing out the surface completely.',
    exampleSentence: 'The effacement of enemy radar installations ensured air dominance.'
  },
  {
    id: 'v-6', word: 'FASTIDIOUS', type: 'Synonym',
    meaning: 'Very attentive to and concerned about accuracy and detail.',
    synonyms: ['Meticulous', 'Punctilious', 'Scrupulous', 'Fussy'],
    antonyms: ['Careless', 'Sloppy', 'Negligent', 'Easygoing'],
    mnemonic: 'Fastidious = Fast + Tedious → Takes tedious care fast.',
    exampleSentence: 'Aircraft maintenance engineers must be fastidious in safety checks.'
  },
  {
    id: 'v-7', word: 'GREGARIOUS', type: 'Synonym',
    meaning: 'Fond of company; sociable.',
    synonyms: ['Sociable', 'Extroverted', 'Friendly', 'Companionable'],
    antonyms: ['Reclusive', 'Solitary', 'Introverted', 'Aloof'],
    mnemonic: 'Greg sounds like a group leader who loves talking to everyone.',
    exampleSentence: 'Pilots are generally gregarious during mess dinners.'
  },
  {
    id: 'v-8', word: 'HARBINGER', type: 'One-Word',
    meaning: 'A person or thing that signals the approach of something.',
    synonyms: ['Forerunner', 'Herald', 'Precursor', 'Omen'],
    antonyms: ['Follower', 'Aftermath'],
    mnemonic: 'Harbinger sounds like Bringer of news!',
    exampleSentence: 'Dawn patrol flights are the harbinger of a new day on the airbase.'
  },
  {
    id: 'v-9', word: 'IMPECCABLE', type: 'Synonym',
    meaning: 'In accordance with the highest standards; faultless.',
    synonyms: ['Flawless', 'Spotless', 'Perfect', 'Unblemished'],
    antonyms: ['Flawed', 'Faulty', 'Imperfect', 'Defective'],
    mnemonic: 'Im-peccable = Impossible to peck holes or find flaws in!',
    exampleSentence: 'His discipline and military bearing were impeccable.'
  },
  {
    id: 'v-10', word: 'JUXTAPOSE', type: 'One-Word',
    meaning: 'Place close together for contrasting effect.',
    synonyms: ['Collocate', 'Compare', 'Set side-by-side'],
    antonyms: ['Separate', 'Disconnect', 'Isolate'],
    mnemonic: 'Juxta = Next to. Juxtapose = Pose next to each other to contrast.',
    exampleSentence: 'The briefing juxtaposed fighter tactics with missile defense maneuvers.'
  },
  {
    id: 'v-11', word: 'COGNIZANT', type: 'Synonym',
    meaning: 'Having knowledge or awareness.',
    synonyms: ['Aware', 'Conscious', 'Informed', 'Mindful'],
    antonyms: ['Unaware', 'Ignorant', 'Oblivious'],
    mnemonic: 'Cognizant → Recognize → Being aware of something.',
    exampleSentence: 'Every pilot must be cognizant of weather conditions before take-off.'
  },
  {
    id: 'v-12', word: 'DILIGENT', type: 'Synonym',
    meaning: 'Having or showing care and effort in one\'s work.',
    synonyms: ['Hardworking', 'Assiduous', 'Industrious', 'Meticulous'],
    antonyms: ['Lazy', 'Negligent', 'Idle', 'Careless'],
    mnemonic: 'Diligent sounds like "dil" (heart) + gent → working with heart.',
    exampleSentence: 'Diligent preparation is the key to cracking the AFCAT exam.'
  },
  {
    id: 'v-13', word: 'ELOQUENT', type: 'Synonym',
    meaning: 'Fluent or persuasive in speaking or writing.',
    synonyms: ['Articulate', 'Fluent', 'Expressive', 'Silver-tongued'],
    antonyms: ['Inarticulate', 'Tongue-tied', 'Stammering'],
    mnemonic: 'Elo + Quent → Elegant in speaking. Flow of words.',
    exampleSentence: 'The Squadron Leader\'s eloquent speech inspired the recruits.'
  },
  {
    id: 'v-14', word: 'FORTITUDE', type: 'Synonym',
    meaning: 'Courage in pain or adversity.',
    synonyms: ['Courage', 'Bravery', 'Resilience', 'Endurance'],
    antonyms: ['Cowardice', 'Weakness', 'Timidity'],
    mnemonic: 'Fort + itude → Strong like a fort against adversity.',
    exampleSentence: 'Fighter pilots must show fortitude during extreme G-force maneuvers.'
  },
  {
    id: 'v-15', word: 'GARRULOUS', type: 'Antonym',
    meaning: 'Excessively talkative, especially on trivial matters.',
    synonyms: ['Talkative', 'Loquacious', 'Chatty', 'Verbose'],
    antonyms: ['Taciturn', 'Reticent', 'Reserved', 'Silent'],
    mnemonic: 'Garrulous → Garr Garr → sounds like non-stop talking!',
    exampleSentence: 'A garrulous officer can inadvertently leak classified information.'
  },
  {
    id: 'v-16', word: 'HALCYON', type: 'Synonym',
    meaning: 'Denoting a period of time in the past that was idyllically happy and peaceful.',
    synonyms: ['Peaceful', 'Tranquil', 'Serene', 'Blissful'],
    antonyms: ['Turbulent', 'Chaotic', 'Troubled'],
    mnemonic: 'Halcyon = Happy + Calm days of old.',
    exampleSentence: 'He often reminisced about the halcyon days of his training at NDA.'
  },
  {
    id: 'v-17', word: 'IMBROGLIO', type: 'One-Word',
    meaning: 'An extremely confused, complicated, or embarrassing situation.',
    synonyms: ['Mess', 'Tangle', 'Predicament', 'Quagmire'],
    antonyms: ['Clarity', 'Order', 'Resolution'],
    mnemonic: 'Im + Bro + Glio → Bro got into a big mess (glio = tangled).',
    exampleSentence: 'The border dispute created a diplomatic imbroglio between the nations.'
  },
  {
    id: 'v-18', word: 'JOVIAL', type: 'Synonym',
    meaning: 'Cheerful and friendly.',
    synonyms: ['Cheerful', 'Merry', 'Jolly', 'Genial'],
    antonyms: ['Gloomy', 'Sullen', 'Morose', 'Dour'],
    mnemonic: 'Jovial → Joy + ial → Full of joy!',
    exampleSentence: 'The mess hall was filled with jovial banter after a successful sortie.'
  },
  {
    id: 'v-19', word: 'KINETIC', type: 'Synonym',
    meaning: 'Relating to or resulting from motion.',
    synonyms: ['Dynamic', 'Active', 'Energetic', 'Moving'],
    antonyms: ['Static', 'Motionless', 'Inert'],
    mnemonic: 'Kinetic energy = energy of motion. Something active and moving.',
    exampleSentence: 'The kinetic energy of a fighter jet at Mach 2 is extraordinary.'
  },
  {
    id: 'v-20', word: 'LANGUID', type: 'Antonym',
    meaning: 'Displaying or having a disinclination for physical exertion or effort; slow and relaxed.',
    synonyms: ['Lethargic', 'Sluggish', 'Listless', 'Idle'],
    antonyms: ['Energetic', 'Vigorous', 'Active', 'Lively'],
    mnemonic: 'Languid → Language is too slow = being lazy and tired.',
    exampleSentence: 'The heat made the troops feel languid during the afternoon drill.'
  },
  {
    id: 'v-21', word: 'MAGNANIMOUS', type: 'Synonym',
    meaning: 'Generous or forgiving, especially toward a rival or less powerful person.',
    synonyms: ['Generous', 'Charitable', 'Noble', 'Big-hearted'],
    antonyms: ['Petty', 'Vindictive', 'Selfish'],
    mnemonic: 'Magna = Great + Animus = Spirit → Great-spirited / Generous.',
    exampleSentence: 'The victorious commander was magnanimous in his treatment of prisoners.'
  },
  {
    id: 'v-22', word: 'NEFARIOUS', type: 'Antonym',
    meaning: 'Wicked or criminal.',
    synonyms: ['Villainous', 'Evil', 'Heinous', 'Sinister'],
    antonyms: ['Virtuous', 'Noble', 'Good', 'Righteous'],
    mnemonic: 'Nefarious → Negative + Famous → Famous for bad deeds.',
    exampleSentence: 'The nefarious plans of the enemy were thwarted by intelligence intercepts.'
  },
  {
    id: 'v-23', word: 'OBDURATE', type: 'Antonym',
    meaning: 'Stubbornly refusing to change one\'s opinion or course of action.',
    synonyms: ['Stubborn', 'Adamant', 'Obstinate', 'Unyielding'],
    antonyms: ['Flexible', 'Amenable', 'Compliant'],
    mnemonic: 'Ob + Dura + te → Dura means hard → Hardheaded/Stubborn.',
    exampleSentence: 'The obdurate stance of the administration delayed crucial reforms.'
  },
  {
    id: 'v-24', word: 'PENCHANT', type: 'Synonym',
    meaning: 'A strong or habitual liking for something; a tendency.',
    synonyms: ['Fondness', 'Liking', 'Preference', 'Inclination'],
    antonyms: ['Aversion', 'Dislike', 'Hatred'],
    mnemonic: 'Pen + Chant → You like to chant with a pen → Strong liking.',
    exampleSentence: 'Dhruv has a penchant for learning new military aircraft specifications.'
  },
  {
    id: 'v-25', word: 'QUINTESSENTIAL', type: 'Synonym',
    meaning: 'Representing the most perfect or typical example of a quality or class.',
    synonyms: ['Archetypal', 'Classic', 'Ideal', 'Ultimate'],
    antonyms: ['Atypical', 'Imperfect', 'Inferior'],
    mnemonic: 'Quint = Fifth essence → The purest, most perfect form of something.',
    exampleSentence: 'He was the quintessential officer — disciplined, brave, and humble.'
  },
  {
    id: 'v-26', word: 'RECALCITRANT', type: 'Antonym',
    meaning: 'Having an obstinately uncooperative attitude towards authority.',
    synonyms: ['Defiant', 'Unruly', 'Rebellious', 'Insubordinate'],
    antonyms: ['Obedient', 'Compliant', 'Submissive', 'Docile'],
    mnemonic: 'Recal + citrant → Recall the citrant (one who cites excuses to disobey).',
    exampleSentence: 'Recalcitrant cadets are not tolerated during basic training.'
  },
  {
    id: 'v-27', word: 'SANGUINE', type: 'Synonym',
    meaning: 'Optimistic or positive, especially in a difficult situation.',
    synonyms: ['Optimistic', 'Hopeful', 'Positive', 'Buoyant'],
    antonyms: ['Pessimistic', 'Gloomy', 'Despondent'],
    mnemonic: 'Sang (blood) + uine → Red-blooded = Full of life and optimism.',
    exampleSentence: 'Despite the setback, the commander remained sanguine about the mission.'
  },
  {
    id: 'v-28', word: 'TACITURN', type: 'Antonym',
    meaning: 'Reserved or uncommunicative in speech; saying little.',
    synonyms: ['Silent', 'Reticent', 'Reserved', 'Quiet'],
    antonyms: ['Talkative', 'Garrulous', 'Loquacious', 'Chatty'],
    mnemonic: 'Tacit = Silent → Taciturn = One who is habitually silent.',
    exampleSentence: 'The taciturn sniper revealed nothing about the upcoming operation.'
  },
  {
    id: 'v-29', word: 'UBIQUITOUS', type: 'Synonym',
    meaning: 'Present, appearing, or found everywhere.',
    synonyms: ['Omnipresent', 'Universal', 'Widespread', 'Pervasive'],
    antonyms: ['Rare', 'Scarce', 'Limited'],
    mnemonic: 'U-bi-Quit-ous → You be quit? No! You are everywhere!',
    exampleSentence: 'Smartphones have become ubiquitous in modern military communication.'
  },
  {
    id: 'v-30', word: 'VENERABLE', type: 'Synonym',
    meaning: 'Accorded a great deal of respect, especially because of age, wisdom, or character.',
    synonyms: ['Respected', 'Revered', 'Esteemed', 'Distinguished'],
    antonyms: ['Disrespected', 'Dishonored', 'Disreputable'],
    mnemonic: 'Vener + able → Worthy of being venerated (respected).',
    exampleSentence: 'The venerable Air Chief Marshal was felicitated at the annual ceremony.'
  },
  {
    id: 'v-31', word: 'WHIMSICAL', type: 'Synonym',
    meaning: 'Playfully quaint or fanciful, especially in an appealing and amusing way.',
    synonyms: ['Playful', 'Fanciful', 'Capricious', 'Quirky'],
    antonyms: ['Serious', 'Practical', 'Predictable'],
    mnemonic: 'Whim + sical → Based on whims, moods. Unpredictable and playful.',
    exampleSentence: 'His whimsical humor lightened the mood during tense briefings.'
  },
  {
    id: 'v-32', word: 'ZEALOUS', type: 'Synonym',
    meaning: 'Having or showing great energy or enthusiasm in pursuit of a cause.',
    synonyms: ['Passionate', 'Fervent', 'Ardent', 'Eager'],
    antonyms: ['Apathetic', 'Indifferent', 'Unenthusiastic'],
    mnemonic: 'Zeal + ous → Full of zeal (passion).',
    exampleSentence: 'The zealous cadets volunteered for every training exercise.'
  },
  {
    id: 'v-33', word: 'ACRIMONIOUS', type: 'Antonym',
    meaning: 'Angry and bitter in manner or tone.',
    synonyms: ['Bitter', 'Hostile', 'Rancorous', 'Caustic'],
    antonyms: ['Amicable', 'Friendly', 'Cordial', 'Pleasant'],
    mnemonic: 'Acri (acid) + monious → Acid-like bitterness in relationships.',
    exampleSentence: 'The acrimonious debate between the two factions delayed the policy decision.'
  },
  {
    id: 'v-34', word: 'BELLIGERENT', type: 'Antonym',
    meaning: 'Hostile and aggressive.',
    synonyms: ['Aggressive', 'Hostile', 'Combative', 'Pugnacious'],
    antonyms: ['Peaceful', 'Friendly', 'Amicable', 'Pacifist'],
    mnemonic: 'Belli (war) + gerent → War-like behavior. Ready to fight.',
    exampleSentence: 'The belligerent nation continued its provocative military posturing.'
  },
  {
    id: 'v-35', word: 'CLANDESTINE', type: 'Synonym',
    meaning: 'Kept secret or done secretively, especially because illicit.',
    synonyms: ['Secret', 'Covert', 'Surreptitious', 'Stealthy'],
    antonyms: ['Open', 'Overt', 'Public', 'Transparent'],
    mnemonic: 'Clan + Destine → A clan doing things secretly, destined to hide.',
    exampleSentence: 'The clandestine operation neutralized the enemy\'s communication network.'
  },
  {
    id: 'v-36', word: 'DEBILITATE', type: 'Antonym',
    meaning: 'To make someone weak and infirm.',
    synonyms: ['Weaken', 'Enfeeble', 'Incapacitate', 'Devitalize'],
    antonyms: ['Strengthen', 'Invigorate', 'Energize', 'Empower'],
    mnemonic: 'Debilitate = De + ability → Removing someone\'s ability/strength.',
    exampleSentence: 'The extreme heat debilitated the soldiers during the desert exercise.'
  },
  {
    id: 'v-37', word: 'EQUANIMITY', type: 'Synonym',
    meaning: 'Mental calmness, composure, and evenness of temper.',
    synonyms: ['Composure', 'Calmness', 'Serenity', 'Poise'],
    antonyms: ['Anxiety', 'Agitation', 'Distress', 'Panic'],
    mnemonic: 'Equa + nimity → Equal mind → Balanced and calm state of mind.',
    exampleSentence: 'A pilot must maintain equanimity even during engine failures.'
  },
  {
    id: 'v-38', word: 'FRIVOLOUS', type: 'Antonym',
    meaning: 'Not having any serious purpose or value.',
    synonyms: ['Trivial', 'Silly', 'Petty', 'Superficial'],
    antonyms: ['Serious', 'Important', 'Significant', 'Grave'],
    mnemonic: 'Fri + volous → Free + volume → Empty talk, not serious.',
    exampleSentence: 'Frivolous complaints waste the commanding officer\'s time.'
  },
  {
    id: 'v-39', word: 'GULLIBLE', type: 'Antonym',
    meaning: 'Easily persuaded to believe something; credulous.',
    synonyms: ['Naive', 'Credulous', 'Trusting', 'Innocent'],
    antonyms: ['Skeptical', 'Suspicious', 'Shrewd', 'Astute'],
    mnemonic: 'Gull + ible → Easy to swallow (gulp) anything → Too trusting.',
    exampleSentence: 'Intelligence officers cannot afford to be gullible with unverified sources.'
  },
  {
    id: 'v-40', word: 'HERMIT', type: 'One-Word',
    meaning: 'A person living in solitude as a religious discipline.',
    synonyms: ['Recluse', 'Loner', 'Ascetic', 'Solitary'],
    antonyms: ['Socialite', 'Extrovert'],
    mnemonic: 'Hermit = Her + mit → She submitted herself to solitary life.',
    exampleSentence: 'After retirement, the veteran lived like a hermit in the hills.'
  },
  {
    id: 'v-41', word: 'IMPETUOUS', type: 'Antonym',
    meaning: 'Acting or done quickly and without thought or care.',
    synonyms: ['Rash', 'Hasty', 'Impulsive', 'Reckless'],
    antonyms: ['Cautious', 'Prudent', 'Careful', 'Deliberate'],
    mnemonic: 'Impet + uous → Imp (mischievous) + Petty → Acts on impulse without thinking.',
    exampleSentence: 'An impetuous decision during combat can cost lives.'
  },
  {
    id: 'v-42', word: 'LACONIC', type: 'Synonym',
    meaning: 'Using very few words; concise to the point of seeming rude.',
    synonyms: ['Brief', 'Concise', 'Terse', 'Succinct'],
    antonyms: ['Verbose', 'Wordy', 'Long-winded', 'Garrulous'],
    mnemonic: 'Lac + onic → Lack of words → Using very few words.',
    exampleSentence: 'The commander\'s laconic orders left no room for confusion.'
  },
  {
    id: 'v-43', word: 'METICULOUS', type: 'Synonym',
    meaning: 'Showing great attention to detail; very careful and precise.',
    synonyms: ['Thorough', 'Careful', 'Precise', 'Painstaking'],
    antonyms: ['Careless', 'Sloppy', 'Haphazard'],
    mnemonic: 'Meti + culous → Met-i-cu-lous → I met a very careful person.',
    exampleSentence: 'Pre-flight checks must be meticulous to ensure aircraft safety.'
  },
  {
    id: 'v-44', word: 'NUANCE', type: 'One-Word',
    meaning: 'A subtle difference in meaning, expression, or sound.',
    synonyms: ['Subtlety', 'Shade', 'Distinction', 'Gradation'],
    antonyms: ['Obviousness', 'Bluntness'],
    mnemonic: 'Nuance → New + Ance → A new, subtle angle you hadn\'t noticed.',
    exampleSentence: 'Understanding the nuances of radio communication is critical for pilots.'
  },
  {
    id: 'v-45', word: 'OSTRACIZE', type: 'Antonym',
    meaning: 'Exclude someone from a society or group.',
    synonyms: ['Banish', 'Exclude', 'Shun', 'Blackball'],
    antonyms: ['Welcome', 'Accept', 'Include', 'Embrace'],
    mnemonic: 'Ostracize → Ostrich hides its head → Others make YOU hide.',
    exampleSentence: 'Officers who violate the code of conduct risk being ostracized.'
  },
  {
    id: 'v-46', word: 'PRAGMATIC', type: 'Synonym',
    meaning: 'Dealing with things sensibly and realistically.',
    synonyms: ['Practical', 'Realistic', 'Sensible', 'Down-to-earth'],
    antonyms: ['Idealistic', 'Impractical', 'Unrealistic'],
    mnemonic: 'Prag + matic → Practical + Automatic → Automatically practical.',
    exampleSentence: 'A pragmatic approach to strategy wins more battles than idealism.'
  },
  {
    id: 'v-47', word: 'RESILIENT', type: 'Synonym',
    meaning: 'Able to recover quickly from difficult conditions.',
    synonyms: ['Tough', 'Hardy', 'Adaptable', 'Strong'],
    antonyms: ['Fragile', 'Weak', 'Vulnerable'],
    mnemonic: 'Re + silient → Silence again → Bounces back to silence (peace) after trouble.',
    exampleSentence: 'Indian armed forces are resilient in the face of any adversity.'
  },
  {
    id: 'v-48', word: 'SPURIOUS', type: 'Antonym',
    meaning: 'Not being what it purports to be; false or fake.',
    synonyms: ['Fake', 'Bogus', 'Fraudulent', 'Counterfeit'],
    antonyms: ['Genuine', 'Authentic', 'Real', 'Legitimate'],
    mnemonic: 'Spurious → Spur + ious → Spurred by lies → Not genuine.',
    exampleSentence: 'The intelligence report dismissed the spurious claims from the enemy.'
  },
  {
    id: 'v-49', word: 'TENACIOUS', type: 'Synonym',
    meaning: 'Holding firmly to something; persistent and determined.',
    synonyms: ['Persistent', 'Determined', 'Resolute', 'Dogged'],
    antonyms: ['Irresolute', 'Weak-willed', 'Yielding'],
    mnemonic: 'Ten + acious → Holds on with 10 fingers → Never lets go!',
    exampleSentence: 'His tenacious preparation for AFCAT paid off with a top rank.'
  },
  {
    id: 'v-50', word: 'UNSCRUPULOUS', type: 'Antonym',
    meaning: 'Having or showing no moral principles; not honest or fair.',
    synonyms: ['Dishonest', 'Immoral', 'Corrupt', 'Unprincipled'],
    antonyms: ['Ethical', 'Honest', 'Principled', 'Scrupulous'],
    mnemonic: 'Un + Scrupulous → Without scruples (moral standards).',
    exampleSentence: 'Unscrupulous conduct is grounds for court-martial in the military.'
  },
  {
    id: 'v-51', word: 'VORACIOUS', type: 'Synonym',
    meaning: 'Having a very eager approach to an activity; or wanting huge quantities of food.',
    synonyms: ['Insatiable', 'Ravenous', 'Avid', 'Greedy'],
    antonyms: ['Satisfied', 'Content', 'Moderate'],
    mnemonic: 'Vor + acious → Devour + ious → Devouring everything hungrily.',
    exampleSentence: 'A voracious reader, Dhruv consumed military history books rapidly.'
  },
  {
    id: 'v-52', word: 'WARY', type: 'Synonym',
    meaning: 'Feeling or showing caution about possible dangers.',
    synonyms: ['Cautious', 'Vigilant', 'Alert', 'Watchful'],
    antonyms: ['Reckless', 'Careless', 'Heedless', 'Unwary'],
    mnemonic: 'Wary → War + y → In war you must always be watchful.',
    exampleSentence: 'Soldiers on patrol remain wary of ambushes at all times.'
  },
  {
    id: 'v-53', word: 'PHILANTHROPIST', type: 'One-Word',
    meaning: 'A person who seeks to promote the welfare of others, especially through donations.',
    synonyms: ['Benefactor', 'Patron', 'Donor', 'Humanitarian'],
    antonyms: ['Misanthrope', 'Miser'],
    mnemonic: 'Phil (love) + Anthropos (humans) → One who loves humanity.',
    exampleSentence: 'The veteran became a philanthropist, building schools for military families.'
  },
  {
    id: 'v-54', word: 'MISANTHROPE', type: 'One-Word',
    meaning: 'A person who dislikes humankind and avoids human society.',
    synonyms: ['Cynic', 'Recluse', 'Pessimist'],
    antonyms: ['Philanthropist', 'Humanitarian', 'Altruist'],
    mnemonic: 'Mis (hate) + Anthrope (humans) → One who hates humans.',
    exampleSentence: 'The grumpy professor was a misanthrope who preferred books to people.'
  },
  {
    id: 'v-55', word: 'EPHEMERAL', type: 'Antonym',
    meaning: 'Lasting for a very short time.',
    synonyms: ['Transient', 'Fleeting', 'Brief', 'Short-lived'],
    antonyms: ['Permanent', 'Enduring', 'Perpetual', 'Eternal'],
    mnemonic: 'E + FEM + eral → A femur bone lasts, but this doesn\'t!',
    exampleSentence: 'Fame is often ephemeral, but a soldier\'s sacrifice is remembered forever.'
  },
  {
    id: 'v-56', word: 'PERENNIAL', type: 'Synonym',
    meaning: 'Lasting for an indefinitely long time; enduring.',
    synonyms: ['Enduring', 'Perpetual', 'Everlasting', 'Constant'],
    antonyms: ['Temporary', 'Ephemeral', 'Fleeting'],
    mnemonic: 'Per + ennial → Per year → Comes every year → Everlasting.',
    exampleSentence: 'Water scarcity is a perennial challenge for border outposts.'
  },
  {
    id: 'v-57', word: 'AMELIORATE', type: 'Synonym',
    meaning: 'To make something bad or unsatisfactory better.',
    synonyms: ['Improve', 'Enhance', 'Better', 'Upgrade'],
    antonyms: ['Worsen', 'Aggravate', 'Deteriorate'],
    mnemonic: 'A + Meliorate → A better (amelio = better in Latin) version.',
    exampleSentence: 'New policies were introduced to ameliorate living conditions at remote bases.'
  },
  {
    id: 'v-58', word: 'INDIGENT', type: 'One-Word',
    meaning: 'Poor; needy.',
    synonyms: ['Impoverished', 'Destitute', 'Penniless', 'Needy'],
    antonyms: ['Wealthy', 'Affluent', 'Rich', 'Prosperous'],
    mnemonic: 'Indi + gent → Indian gent without money → Poor.',
    exampleSentence: 'The charity helped indigent families of fallen soldiers.'
  },
  {
    id: 'v-59', word: 'ALTRUISTIC', type: 'Synonym',
    meaning: 'Showing a selfless concern for the well-being of others.',
    synonyms: ['Selfless', 'Generous', 'Philanthropic', 'Humanitarian'],
    antonyms: ['Selfish', 'Self-centered', 'Egotistical'],
    mnemonic: 'Altru + istic → All True + istic → Truly caring for all others.',
    exampleSentence: 'An altruistic spirit is the hallmark of every military officer.'
  },
  {
    id: 'v-60', word: 'CACOPHONY', type: 'One-Word',
    meaning: 'A harsh, discordant mixture of sounds.',
    synonyms: ['Discord', 'Dissonance', 'Din', 'Noise'],
    antonyms: ['Harmony', 'Melody', 'Euphony'],
    mnemonic: 'Caco (bad) + Phony (sound) → Bad sound → Harsh noise.',
    exampleSentence: 'The cacophony of jet engines on the tarmac was deafening.'
  }
];
