import { Lesson } from "./types";

export const lessons: Lesson[] = [
  {
    id: "alphabet-pronunciation",
    title: "Alphabet & Pronunciation",
    titleDe: "Alphabet und Aussprache",
    level: "beginner",
    order: 1,
    description:
      "Master the German alphabet, umlauts (ä, ö, ü), ß, the sounds that differ most from English, and basic stress patterns so you can read new words aloud with confidence.",
    objectives: [
      "Recite the German alphabet including ä, ö, ü, and ß",
      "Pronounce the German ch, r, and the three umlauts",
      "Distinguish hard and soft ch (ich vs ach)",
      "Recognize common letter–sound patterns (z, v, w, s, sp/st)",
      "Apply basic word stress (usually on the first syllable)",
    ],
    content: `## Why start with sounds

German spelling is more consistent than English, but several sounds are new for English speakers. Learning them early makes listening and speaking much easier.

## The German alphabet

A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

Special characters:

- **Ä ä** — like “e” in *bed* (longer/tenser in many words)
- **Ö ö** — say “e” (as in *bed*) while rounding the lips
- **Ü ü** — say “ee” while rounding the lips tightly
- **ß** (Eszett / sharp s) — voiceless “ss”; never at the start of a word (*Straße, heiß*)

After the 1996 spelling reform, **ss** is used after short vowels (*muss*), **ß** after long vowels/diphthongs (*Fuß, weiß*). In Switzerland, **ss** is used instead of **ß**.

### Letter names (for spelling)

a, be, ce, de, e, ef, ge, ha, i, jot, ka, el, em, en, o, pe, ku, er, es, te, u, vau, we, ix, üpsilon, zet

## The most important new sounds

### 1. Umlauts

| Letter | How to produce it | Examples |
|--------|-------------------|----------|
| **ä** | like *e* in *bed* | Mädchen, Käse, spät |
| **ö** | *e* in *bed* + rounded lips | schön, Köln, möchten |
| **ü** | *ee* + rounded lips | Tür, für, München |

Minimal practice: *schon / schön*, *fuhren / führen*, *muss / müßig* (focus on lip shape).

### 2. The two **ch** sounds

- After **i, e, ä, ö, ü, ei, eu, äu** → soft “ich-Laut” (like a hissed “h” toward the palate): *ich, echt, Bücher, leicht*
- After **a, o, u, au** → harder “ach-Laut” (like Scottish *loch*): *Buch, noch, auch, Nacht*

*chen* diminutives always use the soft sound: *Mädchen, Häuschen*.

### 3. The German **r**

Often a guttural sound in the throat (especially at the start of syllables: *rot, sprechen*). At the end of syllables it may weaken toward an “a”-like sound: *Mutter, besser*. Regional variation is large; a soft back-of-throat **r** is a good learner target.

### 4. Other important consonants

| Spelling | Sound | Examples |
|----------|--------|----------|
| **z** | always “ts” | Zeit, Katze, Herz |
| **w** | English “v” | Wasser, wo, Wein |
| **v** | usually “f” | Vater, viel; sometimes “v” in loanwords (*Vase*) |
| **s** at start before vowel | often “z” | Sohn, sehen, Sonne |
| **ß / ss** | voiceless “s” | Straße, müssen |
| **sp- / st-** at word start | “shp- / sht-” | sprechen, Stein, Sport |
| **j** | English “y” | ja, Jahr, junge |
| **sch** | English “sh” | Schule, schön |
| **tsch** | English “ch” | Deutsch, Quatsch |
| **pf** | both letters pronounced | Pferd, Apfel |

### 5. Vowels: long vs short

German distinguishes length. A vowel is often **long** when:

- followed by a single consonant: *Tag, den, Ofen*
- doubled in writing with silent **h**: *Uhr, gehen, Sohn*
- written double: *Meer, Boot* (or *ie* for long i: *viel, liegen*)

A vowel is often **short** before a double consonant: *Mann, Bett, offen, müssen*.

## Word stress

Most native German words stress the **first syllable**: *ˈVater, ˈMutter, ˈFenster, ˈarbeiten*.

Exceptions and patterns:

- Many loanwords keep foreign stress: *Restauˈrant, Hotel, Uniˈversität*
- Separable verb prefixes are stressed: *ˈaufstehen, ˈankommen*
- Inseparable prefixes (*be-, ver-, er-, ent-…*) are unstressed: *beˈsuchen, verˈstehen*

## Practical practice plan

1. Spell your name and city letter by letter in German.
2. Drill: *ich / ach / Buch / Bücher / schon / schön / muss / Fuß*.
3. Read aloud slowly: *Zeit, Wasser, Vater, sprechen, Straße, Mädchen*.
4. Shadow a short native clip daily (news intro or learner podcast).

## Summary

- Master **ä, ö, ü, ß**, both **ch** sounds, **z = ts**, **w = v**, initial **sp/st = shp/sht**.
- Watch vowel length (single vs double consonants).
- Default stress: first syllable; separable prefixes stressed.
- German is largely phonetic once these rules are automatic.`,
    keyVocab: ["Hallo", "Danke", "Ja", "Nein", "ich", "Buch", "schön", "Straße"],
    exercises: [
      {
        type: "multiple",
        question: "How is 'ü' pronounced?",
        options: ["Like 'u' in 'cup'", "Like 'ee' with rounded lips", "Like 'oo' in 'food'"],
        answer: "Like 'ee' with rounded lips",
      },
      {
        type: "multiple",
        question: "Which word uses the soft 'ich-Laut' for ch?",
        options: ["Buch", "ich", "auch"],
        answer: "ich",
      },
      {
        type: "translate",
        question: "Translate: Hello",
        answer: "Hallo",
      },
      {
        type: "fill",
        question: "German 'z' is always pronounced like English _____.",
        answer: "ts",
      },
    ],
  },

  {
    id: "greetings",
    title: "Greetings & Introductions",
    titleDe: "Begrüßungen und Vorstellungen",
    level: "beginner",
    order: 2,
    description:
      "Learn how to greet people at different times of day, introduce yourself, ask basic questions, and choose correctly between du and Sie.",
    objectives: [
      "Use time-appropriate greetings (Guten Morgen, Tag, Abend)",
      "Introduce yourself and ask someone’s name",
      "Ask and answer 'How are you?'",
      "Distinguish du, ihr, and Sie",
      "Use core politeness phrases (bitte, danke, Entschuldigung)",
    ],
    content: `## Greetings by time of day

| German | When to use | Notes |
|--------|-------------|--------|
| **Guten Morgen** | morning | until about 11 |
| **Guten Tag** | daytime hello | safe default |
| **Guten Abend** | evening | from late afternoon/evening |
| **Gute Nacht** | when going to bed | not a general evening hello |
| **Hallo / Hi** | informal | friends, peers |
| **Grüß Gott** | southern Germany / Austria | regional greeting |
| **Servus** | Bavaria / Austria | informal hi/bye |
| **Auf Wiedersehen** | goodbye (formal/neutral) | |
| **Tschüss** | bye (informal) | very common |
| **Bis bald / Bis morgen** | see you soon / tomorrow | |
| **Schönen Tag noch** | have a nice day | when parting |

You can add titles: *Guten Tag, Frau Schneider.* / *Guten Morgen, Herr Klein.*

## Introducing yourself

- **Ich heiße…** — My name is…
- **Mein Name ist…** — My name is… (slightly more formal)
- **Ich bin…** — I am… (name, job, nationality)
- **Freut mich.** / **Freut mich, Sie kennenzulernen.** — Nice to meet you
- **Angenehm.** — Pleased to meet you (formal, brief)

Asking someone’s name:

- Formal: **Wie heißen Sie?** / **Wie ist Ihr Name?**
- Informal: **Wie heißt du?** / **Wie ist dein Name?**

## How are you?

| Formal | Informal |
|--------|----------|
| Wie geht es Ihnen? | Wie geht’s? / Wie geht es dir? |
| Wie geht es Ihnen denn? | Was geht ab? (very casual) |

Common answers:

- **Mir geht es gut.** / **Gut, danke.**
- **Es geht.** (so-so)
- **Nicht so gut.**
- Return the question: **Und Ihnen?** / **Und dir?**

## Du, ihr, and Sie

**Sie** (always capital in this meaning):

- strangers
- older people (until invited otherwise)
- professional and service contexts
- polite plural and singular

**du**:

- friends, family, children
- peers in informal settings
- when someone says: *Wir können uns duzen.*

**ihr**:

- informal plural “you” (a group of friends)

Starting with **Sie** is safer. Switching to **du** is a social signal of closeness.

## Essential polite phrases

- **Bitte** — please / you’re welcome
- **Danke** / **Danke schön** / **Vielen Dank** — thank you
- **Bitte schön** / **Gern geschehen** — you’re welcome
- **Entschuldigung** / **Entschuldigen Sie** — excuse me / sorry
- **Es tut mir leid.** — I’m sorry
- **Können Sie das bitte wiederholen?** — Could you repeat that?
- **Sprechen Sie bitte langsamer.** — Please speak more slowly.
- **Ich verstehe nicht.** — I don’t understand.
- **Sprechen Sie Englisch?** — Do you speak English?
- **Ich spreche nur wenig Deutsch.** — I only speak a little German.

## Model dialogue (formal)

— Guten Tag.  
— Guten Tag.  
— Ich heiße Alex Müller. Freut mich.  
— Maria Schneider. Freut mich auch.  
— Wie geht es Ihnen?  
— Gut, danke. Und Ihnen?  
— Auch gut, danke.

## Model dialogue (informal)

— Hallo! Wie geht’s?  
— Gut, und dir?  
— Auch gut. Wie heißt du?  
— Lea. Und du?  
— Tom. Bis bald!  
— Tschüss!

## Cultural notes

- A firm handshake is common in formal greetings.
- Titles (*Herr, Frau*) + surname are used more than in casual English contexts.
- Always greet staff when entering a small shop: *Guten Tag!*

## Summary

- **Guten Tag** is the all-purpose polite hello; **Tschüss** for informal goodbye.
- **Ich heiße…** + **Freut mich.**
- Use **Sie** until invited to use **du**.
- Keep *bitte, danke, Entschuldigung, ich verstehe nicht* ready at all times.`,
    keyVocab: [
      "Guten Tag",
      "Guten Morgen",
      "Guten Abend",
      "Tschüss",
      "Danke",
      "Bitte",
      "Ich heiße",
      "Freut mich",
      "Wie geht's",
    ],
    exercises: [
      {
        type: "multiple",
        question: "Which form is formal?",
        options: ["Wie geht's?", "Wie geht es Ihnen?", "Hallo"],
        answer: "Wie geht es Ihnen?",
      },
      {
        type: "fill",
        question: "Complete: Ich _____ Anna. (heißen, present)",
        answer: "heiße",
      },
      {
        type: "multiple",
        question: "With your new manager on day one, use:",
        options: ["du", "Sie", "ihr"],
        answer: "Sie",
      },
      {
        type: "translate",
        question: "Translate: Nice to meet you",
        answer: "Freut mich",
      },
    ],
  },

  {
    id: "articles-gender-lesson",
    title: "Articles & Gender of Nouns",
    titleDe: "Artikel und Genus",
    level: "beginner",
    order: 3,
    description:
      "Understand der/die/das, why gender matters, how indefinite articles work in the nominative, and how to learn noun gender effectively.",
    objectives: [
      "Use der, die, das, and die (plural) in the nominative",
      "Use ein, eine, ein correctly",
      "Explain why gender affects articles, adjectives, and pronouns",
      "Apply common gender patterns while accepting exceptions",
      "Always learn nouns together with their article",
    ],
    content: `## Why gender is central in German

Every German noun is **masculine (der)**, **feminine (die)**, or **neuter (das)**. Gender is grammatical: *der Tisch* (table) is masculine, *die Lampe* (lamp) is feminine, *das Buch* (book) is neuter.

Gender controls:

- articles (*der/die/das*, *ein/eine*)
- adjective endings
- pronouns (*er/sie/es*)
- relative pronouns and much of case morphology

**Always learn nouns with their article:** *der Apfel, die Milch, das Wasser*.

## Definite articles in the nominative (“the”)

| Gender / number | Article | Example |
|-----------------|---------|---------|
| masculine | **der** | der Mann, der Tisch |
| feminine | **die** | die Frau, die Stadt |
| neuter | **das** | das Kind, das Buch |
| plural (all genders) | **die** | die Männer, die Bücher |

## Indefinite articles in the nominative (“a / an”)

| Gender | Article | Example |
|--------|---------|---------|
| masculine | **ein** | ein Mann, ein Tisch |
| feminine | **eine** | eine Frau, eine Stadt |
| neuter | **ein** | ein Kind, ein Buch |
| plural | *(usually no indefinite; use keine for “no”)* | keine Bücher |

There is no exact plural of *ein*; for “some books” German often uses bare plural or quantifiers: *Bücher, einige Bücher, ein paar Bücher*.

## Negative article: kein

*Kein* means “no / not a” and declines roughly like *ein*:

- *Ich habe **keinen** Bruder.*  
- *Das ist **keine** gute Idee.*  
- *Wir haben **kein** Geld.*  
- *Es gibt **keine** Nachrichten.*

## Gender patterns (helpful tendencies)

Often **masculine (der)**:

- days, months, seasons: *der Montag, der Januar, der Sommer*
- weather nouns: *der Regen, der Wind, der Schnee*
- many nouns in **-er, -en, -el** (not a rule with certainty): *der Lehrer, der Garten*
- **-ling, -ismus, -or**: *der Frühling, der Tourismus, der Motor*

Often **feminine (die)**:

- **-ung, -heit, -keit, -schaft, -ion, -tät, -ik**: *die Zeitung, die Freiheit, die Möglichkeit, die Freundschaft, die Nation, die Universität, die Musik*
- many trees and flowers: *die Eiche, die Rose* (but *der Apfelbaum*)

Often **neuter (das)**:

- diminutives **-chen, -lein**: *das Mädchen, das Häuschen* (always neuter!)
- infinitives used as nouns: *das Essen, das Schwimmen*
- many metals and chemical elements: *das Gold, das Eisen*
- **-tum, -ment**: *das Eigentum, das Instrument* (many exceptions among loans)

**Warning:** patterns help, but dictionaries win. *Das Mädchen* is neuter even though it means “girl”.

## Plural forms (preview)

German plurals are varied: *-e, -er, -n/-en, -s*, sometimes with umlaut (*der Apfel → die Äpfel*). Always learn plural together with the noun when possible: *das Buch – die Bücher*.

## Building simple phrases

- *der schwarze Kaffee*  
- *eine große Stadt*  
- *das neue Auto*  
- *die alten Häuser*

(Full adjective endings come in a later grammar topic; notice that the article already signals gender.)

## Learning strategy

1. Flashcards: front *house*, back *das Haus (Häuser)*.  
2. Color-code: blue = der, red = die, green = das.  
3. Speak in full noun phrases, not bare nouns.  
4. When unsure, still pick an article and correct later — silence is worse for practice.

## Summary

- Three genders: **der / die / das**; plural definite = **die**.  
- Indefinite: **ein / eine / ein**.  
- Negative: **kein**.  
- Learn **article + noun (+ plural)** as one unit.  
- Patterns help; exceptions are normal.`,
    keyVocab: ["der", "die", "das", "ein", "eine", "kein", "der Mann", "die Frau", "das Kind"],
    exercises: [
      {
        type: "multiple",
        question: "What is the neuter definite article?",
        options: ["der", "die", "das"],
        answer: "das",
      },
      {
        type: "translate",
        question: "a book (neuter)",
        answer: "ein Buch",
      },
      {
        type: "multiple",
        question: "Diminutives with -chen are always:",
        options: ["masculine", "feminine", "neuter"],
        answer: "neuter",
      },
      {
        type: "fill",
        question: "Ich habe _____ Auto. (kein, neuter nominative)",
        answer: "kein",
      },
    ],
  },

  {
    id: "sein-haben-lesson",
    title: "Sein and Haben",
    titleDe: "Sein und haben",
    level: "beginner",
    order: 4,
    description:
      "Master the present tense of sein and haben — the two core verbs of German — including age, fixed expressions, and their role as auxiliaries.",
    objectives: [
      "Conjugate sein and haben in the present tense",
      "Use sein for identity, profession, location, and adjectives",
      "Use haben for possession and common fixed expressions",
      "Say your age correctly with sein",
      "Recognize both as auxiliaries for the Perfekt",
    ],
    content: `## Why these two verbs come first

**Sein** (to be) and **haben** (to have) appear in countless everyday sentences and later form the Perfekt (present perfect). Memorize their present forms until automatic.

## Sein — to be

| Pronoun | Form | Example |
|---------|------|---------|
| ich | **bin** | Ich bin Student. |
| du | **bist** | Du bist müde. |
| er / sie / es | **ist** | Sie ist Ärztin. |
| wir | **sind** | Wir sind in Berlin. |
| ihr | **seid** | Ihr seid nett. |
| sie / Sie | **sind** | Sie sind bereit. |

### Main uses of sein

1. **Identity** — *Ich bin Anna. Das ist mein Bruder.*  
2. **Profession** (often without article) — *Er ist Lehrer. Sie ist Ingenieurin.*  
   With a modifier: *Er ist ein guter Lehrer.*  
3. **Nationality / origin** — *Wir sind Deutsche. Ich bin aus Österreich.*  
4. **Location** — *Das Buch ist auf dem Tisch. Sie sind zu Hause.*  
5. **Adjectives** — *Du bist groß. Das Wetter ist schön.*  
6. **Age** — *Ich bin 25 Jahre alt.* (uses **sein**, not haben!)  
7. **Time / date** — *Heute ist Montag. Es ist drei Uhr.*  
8. **Auxiliary** for many Perfekt forms (*gehen, kommen, bleiben*…).

## Haben — to have

| Pronoun | Form | Example |
|---------|------|---------|
| ich | **habe** | Ich habe einen Hund. |
| du | **hast** | Du hast Recht. |
| er / sie / es | **hat** | Er hat eine Idee. |
| wir | **haben** | Wir haben Zeit. |
| ihr | **habt** | Ihr habt Glück. |
| sie / Sie | **haben** | Sie haben zwei Kinder. |

### Main uses of haben

1. **Possession** — *Ich habe ein Auto. Hast du mein Handy?*  
2. **Fixed expressions** (English often uses “to be”)

| Expression | Meaning |
|------------|---------|
| Hunger haben | to be hungry |
| Durst haben | to be thirsty |
| Recht haben | to be right |
| Unrecht haben | to be wrong |
| Angst haben (vor) | to be afraid (of) |
| Lust haben (auf) | to feel like |
| Zeit haben | to have time |
| Pech haben | to be unlucky |
| Glück haben | to be lucky |
| Probleme haben | to have problems |

3. **Auxiliary** for most verbs in the Perfekt.

## Sein vs haben — typical mistakes

| English | Correct German | Incorrect |
|---------|----------------|-----------|
| I am 20 | Ich bin 20 Jahre alt | Ich habe 20 Jahre |
| I am hungry | Ich habe Hunger | Ich bin Hunger |
| I am right | Ich habe Recht | Ich bin Recht |
| I am cold (feel cold) | Mir ist kalt / Ich friere | Ich bin kalt (means emotionally cold) |

## Negation

- *Ich **bin nicht** müde.*  
- *Sie **ist nicht** hier.*  
- *Ich **habe kein** Auto.* (*kein* negates nouns)  
- *Wir **haben keinen** Hunger.*

## Questions

- *Sind Sie bereit?* / *Bist du bereit?*  
- *Haben Sie Zeit?* / *Hast du Zeit?*  
- *Wie alt bist du?* / *Wie alt sind Sie?*

## Short practice

1. I am a student. → *Ich bin Student(in).*  
2. She is tired. → *Sie ist müde.*  
3. We are in Germany. → *Wir sind in Deutschland.*  
4. They have two cats. → *Sie haben zwei Katzen.*  
5. Are you hungry? → *Hast du Hunger? / Haben Sie Hunger?*

## Summary

- **Sein**: identity, job, location, adjectives, **age**.  
- **Haben**: possession + Hunger/Durst/Recht/Angst/Lust…  
- Learn full present charts by heart.  
- Both return as Perfekt auxiliaries later.`,
    keyVocab: [
      "sein",
      "haben",
      "ich bin",
      "ich habe",
      "Hunger haben",
      "Durst haben",
      "Recht haben",
      "Jahre alt",
    ],
    exercises: [
      {
        type: "fill",
        question: "Complete: Ich _____ Student. (sein)",
        answer: "bin",
      },
      {
        type: "multiple",
        question: "How do you say 'I am 25 years old'?",
        options: ["Ich habe 25 Jahre", "Ich bin 25 Jahre alt", "Ich 25 Jahre"],
        answer: "Ich bin 25 Jahre alt",
      },
      {
        type: "translate",
        question: "We are hungry",
        answer: "Wir haben Hunger",
      },
      {
        type: "fill",
        question: "Sie _____ (haben) zwei Kinder.",
        answer: "haben",
      },
    ],
  },

  {
    id: "present-verbs",
    title: "Present Tense of Regular Verbs",
    titleDe: "Präsens regelmäßiger Verben",
    level: "beginner",
    order: 5,
    description:
      "Conjugate regular German verbs in the present tense, handle common stem changes, and build affirmative, negative, and question sentences.",
    objectives: [
      "Apply the regular present endings (-e, -st, -t, -en, -t, -en)",
      "Conjugate high-frequency regular verbs",
      "Recognize stem-changing verbs (e→i, e→ie, a→ä)",
      "Form negatives with nicht and questions by inversion",
    ],
    content: `## The regular present pattern

Take **machen** (to do / make): remove **-en** → stem **mach-**, then add:

| Pronoun | Ending | Form |
|---------|--------|------|
| ich | -e | mache |
| du | -st | machst |
| er / sie / es | -t | macht |
| wir | -en | machen |
| ihr | -t | macht |
| sie / Sie | -en | machen |

If the stem ends in **s, ss, z, x, tz**, *du* often takes only **-t**: *du heißt, du tanzt* (not *heißst*).  
If the stem ends in **d/t**, *du/er* may insert **e**: *du arbeitest, er arbeitet*.

## High-frequency regular verbs

wohnen, arbeiten, lernen, spielen, kaufen, kosten, fragen, sagen, hören, machen, lieben, brauchen, glauben, leben, reisen, öffnen, speichern…

## Stem-changing verbs (very important)

Many common strong verbs change the stem vowel in **du** and **er/sie/es** only:

### e → i

| Infinitive | du | er/sie/es |
|------------|----|-----------|
| sprechen | sprichst | spricht |
| helfen | hilfst | hilft |
| geben | gibst | gibt |
| nehmen | nimmst | nimmt |
| essen | isst | isst |

### e → ie

| Infinitive | du | er/sie/es |
|------------|----|-----------|
| sehen | siehst | sieht |
| lesen | liest | liest |
| empfehlen | empfiehlst | empfiehlt |

### a → ä

| Infinitive | du | er/sie/es |
|------------|----|-----------|
| fahren | fährst | fährt |
| schlafen | schläfst | schläft |
| tragen | trägst | trägt |
| waschen | wäschst | wäscht |

*wir/ihr/sie* keep the infinitive stem: *wir sprechen, ihr fahrt, sie lesen*.

## Modal verbs (preview)

*können, müssen, wollen, dürfen, sollen, mögen* are irregular in the singular and put the second verb in the infinitive at the end:

- *Ich kann Deutsch sprechen.*  
- *Du musst lernen.*

(Full lesson later.)

## Negation with verbs

- *Ich lerne **nicht**.*  
- *Er spricht **nicht** Englisch.*  
- *Ich habe **kein** Auto.* (*kein* before nouns)

## Questions

Yes/no: put the verb first:

- *Wohnst du in Berlin?*  
- *Arbeitet sie heute?*

W-questions: question word + verb + subject…

- *Wo wohnst du?*  
- *Was machst du?*

## Sample sentences

- *Ich lerne Deutsch.*  
- *Er spricht gut Deutsch.*  
- *Wir arbeiten heute.*  
- *Fährst du mit dem Bus?*  
- *Sie liest ein Buch.*

## Practice method

1. Conjugate 10 verbs fully in writing.  
2. Make one true sentence about your life for each.  
3. Turn each into a question and a negative.

## Summary

- Regular endings: *-e, -st, -t, -en, -t, -en*.  
- Stem changes only in *du* and *er/sie/es* for many strong verbs.  
- Verb-second / verb-first for statements and yes-no questions.  
- *nicht* for verbs/adjectives; *kein* for nouns.`,
    keyVocab: [
      "lernen",
      "machen",
      "wohnen",
      "arbeiten",
      "sprechen",
      "sehen",
      "fahren",
      "geben",
      "lesen",
    ],
    exercises: [
      {
        type: "fill",
        question: "Wir _____ (lernen) Deutsch.",
        answer: "lernen",
      },
      {
        type: "translate",
        question: "I speak German",
        answer: "Ich spreche Deutsch",
      },
      {
        type: "fill",
        question: "Er _____ (fahren) nach Hause.",
        answer: "fährt",
      },
      {
        type: "multiple",
        question: "Correct form: du (lesen)",
        options: ["lest", "liest", "lesst"],
        answer: "liest",
      },
    ],
  },

  {
    id: "numbers-time",
    title: "Numbers, Time & Dates",
    titleDe: "Zahlen, Uhrzeit und Datum",
    level: "beginner",
    order: 6,
    description:
      "Count in German, tell the time (including the half-hour system), name days and months, and say dates correctly.",
    objectives: [
      "Count from 0 to 100+ with correct compound forms",
      "Tell the time using official and colloquial patterns",
      "Name weekdays and months",
      "Produce full dates (day, month, year)",
    ],
    content: `## Numbers 0–20

null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn,  
elf, zwölf, dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn, zwanzig

Notes:

- *eins* becomes *ein* in *ein Uhr*, *einundzwanzig*, before nouns: *ein Kind*  
- *sechzehn* (not *sechszehn*), *siebzehn* (not *siebenzehn*)

## Tens and compounds

| Number | German |
|--------|--------|
| 21 | einundzwanzig |
| 22 | zweiundzwanzig |
| 30 | dreißig |
| 40 | vierzig |
| 50 | fünfzig |
| 60 | sechzig |
| 70 | siebzig |
| 80 | achtzig |
| 90 | neunzig |
| 100 | hundert |
| 101 | hunderteins |
| 200 | zweihundert |
| 1000 | tausend |

**Ones before tens:** 25 = *fünfundzwanzig* (five-and-twenty).

## Telling the time

Questions: **Wie spät ist es?** / **Wie viel Uhr ist es?**

| Time | German (common spoken) |
|------|-------------------------|
| 1:00 | Es ist **ein Uhr**. |
| 2:00 | Es ist **zwei Uhr**. |
| 2:10 | Es ist **zehn nach zwei**. |
| 2:15 | Es ist **Viertel nach zwei**. |
| 2:30 | Es ist **halb drei**. (! half *before* 3) |
| 2:45 | Es ist **Viertel vor drei**. |
| 2:50 | Es ist **zehn vor drei**. |
| 12:00 | Es ist **zwölf Uhr** / **Mittag** |
| 00:00 | **Mitternacht** |

Official 24-hour style (transport, notices): *14:30 Uhr* = *vierzehn Uhr dreißig*.

**Critical point:** *halb drei* = 2:30, not 3:30.

## Days of the week

Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag (or *Sonnabend* in some regions), Sonntag

- *am Montag* = on Monday  
- *jeden Montag* = every Monday  

## Months

Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember

Dates:

- *der 5. Mai* (spoken: *der fünfte Mai*)  
- *der 1. Januar* (*der erste Januar*)  
- Full: *Heute ist Dienstag, der 5. Mai 2026.*

## Other time words

heute, morgen, gestern, jetzt, später, früh, spät,  
morgens, nachmittags, abends, nachts,  
die Woche, der Monat, das Jahr,  
diese Woche, nächste Woche, letzte Woche

## Sample sentences

- *Ich bin einundzwanzig Jahre alt.*  
- *Es ist halb acht.* (7:30)  
- *Der Zug fährt um 9:15 Uhr.*  
- *Mein Geburtstag ist am 12. März.*  
- *Wir treffen uns am Freitag.*

## Summary

- Ones before tens: *einundzwanzig*.  
- *halb drei* = 2:30.  
- *Viertel nach / Viertel vor*.  
- Dates: *am 5. Mai*; first day = *der erste*.`,
    keyVocab: [
      "eins",
      "zwei",
      "zehn",
      "zwanzig",
      "hundert",
      "Montag",
      "Januar",
      "Uhr",
      "heute",
      "morgen",
      "halb",
    ],
    exercises: [
      {
        type: "multiple",
        question: "What is 21 in German?",
        options: ["zwanzigeins", "einundzwanzig", "zwanzigundeins"],
        answer: "einundzwanzig",
      },
      {
        type: "translate",
        question: "It is 2:30 (use halb)",
        answer: "Es ist halb drei",
      },
      {
        type: "fill",
        question: "Heute ist der _____. Januar. (first of the month, spoken form often 'erste')",
        answer: "erste",
      },
    ],
  },

  {
    id: "cases-intro",
    title: "Introduction to Cases",
    titleDe: "Einführung in die Fälle",
    level: "beginner",
    order: 7,
    description:
      "Understand the nominative and accusative cases — the foundation of German sentence structure — and use der→den and ein→einen correctly.",
    objectives: [
      "Identify subject (nominative) vs direct object (accusative)",
      "Change der→den and ein→einen for masculine nouns",
      "Recognize that feminine and neuter articles stay the same in accusative",
      "Use common accusative prepositions (durch, für, gegen, ohne, um)",
    ],
    content: `## What are cases?

A **case** shows a noun’s role in the sentence. German has four cases; this lesson focuses on the first two:

| Case | Role | Question | Example |
|------|------|----------|---------|
| **Nominative** | subject (doer) | Wer? Was? | **Der** Mann liest. |
| **Accusative** | direct object | Wen? Was? | Ich sehe **den** Mann. |

## Nominative — the subject form

This is the dictionary form you learn with nouns:

- *Der Hund bellt.* — The dog barks.  
- *Die Frau arbeitet.*  
- *Das Kind spielt.*  
- *Ein Mann kommt.* / *Eine Frau kommt.* / *Ein Kind kommt.*

## Accusative — the direct object form

The person or thing **directly affected** by the action:

- *Ich sehe den Hund.*  
- *Sie kauft eine Tasche.*  
- *Wir lesen das Buch.*

### Article changes in the accusative

| | Masculine | Feminine | Neuter | Plural |
|--|-----------|----------|--------|--------|
| Definite | **den** | die | das | die |
| Indefinite | **einen** | eine | ein | — |

**Only masculine singular** looks different in accusative for these basic articles. That is why *der → den* and *ein → einen* are the first changes to automate.

## Accusative prepositions (always take accusative)

**durch, für, gegen, ohne, um**

- *Wir gehen **durch** den Park.*  
- *Das Geschenk ist **für** meinen Freund.*  
- *Ich bin **gegen** diese Idee.*  
- *Sie kommt **ohne** ihren Bruder.*  
- *Wir treffen uns **um** den Tisch.* (also time: *um 8 Uhr*)

## Personal pronouns (preview)

| Nominative | Accusative |
|------------|------------|
| ich | mich |
| du | dich |
| er | ihn |
| sie (she) | sie |
| es | es |
| wir | uns |
| ihr | euch |
| sie / Sie | sie / Sie |

*Ich sehe ihn. Er sieht mich.*

## Finding case with questions

- Subject: **Wer?** (who?) / **Was?** (what?) → nominative  
- Direct object: **Wen?** (whom?) / **Was?** → accusative  

*Der Lehrer (nom) fragt den Schüler (acc).*

## Sample sentences

- *Der Student liest den Text.*  
- *Ich habe einen Bruder und eine Schwester.*  
- *Kaufst du den Apfel oder die Banane?*  
- *Ohne dich gehe ich nicht.*  
- *Sie sucht ihren Schlüssel.* (*ihren* = accusative masculine possessive)

## Learning tip

When you learn a new masculine noun, practice both:

- Nominative: *Der Stuhl ist neu.*  
- Accusative: *Ich sehe den Stuhl. / Ich kaufe einen Stuhl.*

## Summary

- Nominative = subject; accusative = direct object.  
- Spotlight change: **der → den**, **ein → einen**.  
- Feminine/neuter articles unchanged in accusative.  
- Memorize: *durch, für, gegen, ohne, um* + accusative.`,
    keyVocab: ["der", "den", "ein", "einen", "für", "ohne", "durch", "mich", "dich", "ihn"],
    exercises: [
      {
        type: "fill",
        question: "Ich sehe _____ Mann. (der)",
        answer: "den",
      },
      {
        type: "multiple",
        question: "Accusative of 'ein' (masculine) is:",
        options: ["ein", "einen", "einem"],
        answer: "einen",
      },
      {
        type: "translate",
        question: "The gift is for my friend (m).",
        answer: "Das Geschenk ist für meinen Freund",
      },
    ],
  },

  {
    id: "word-order-lesson",
    title: "Word Order Basics",
    titleDe: "Grundlagen der Wortstellung",
    level: "beginner",
    order: 8,
    description:
      "Master German verb-second word order in main clauses, form questions, and place nicht and kein correctly.",
    objectives: [
      "Keep the conjugated verb in second position in statements",
      "Form yes/no questions by putting the verb first",
      "Form W-questions with question word + verb",
      "Negate with nicht vs kein in the right place",
    ],
    content: `## The golden rule: verb second (V2)

In a normal German main clause, the **conjugated verb is in position 2**. Position 1 can be the subject or almost any other element (time, place, object) for emphasis.

- *Ich lerne heute Deutsch.*  
- *Heute lerne ich Deutsch.*  
- *Deutsch lerne ich heute.*

Whatever you put first, the verb stays second; the subject moves next to the verb if it was not first.

## Yes/no questions: verb first

- *Lernst du Deutsch?*  
- *Ist das dein Buch?*  
- *Haben Sie Zeit?*

## W-questions: question word first, then verb

- *Wo wohnst du?*  
- *Was machst du?*  
- *Wann beginnt der Kurs?*  
- *Warum lernst du Deutsch?*  
- *Wie geht es Ihnen?*  
- *Wie viel kostet das?*  
- *Wer ist das?*

## Negation: nicht vs kein

**Kein** negates nouns that would take *ein* or no article (indefinite quantity):

- *Ich habe ein Auto.* → *Ich habe **kein** Auto.*  
- *Das ist ein Problem.* → *Das ist **kein** Problem.*

**Nicht** negates verbs, adjectives, adverbs, and definite noun phrases:

- *Ich schlafe **nicht**.*  
- *Das ist **nicht** gut.*  
- *Ich gehe **nicht** ins Kino.*  
- *Das ist **nicht** mein Buch.*

### Placement of nicht

Often near the end of the clause if it negates the whole predicate:

- *Ich gehe heute nicht ins Kino.*

Or directly before the element it negates:

- *Ich habe nicht Peter angerufen, sondern Paul.*

## Subordinate clauses (preview)

Conjunctions like *weil, dass, wenn, obwohl* send the conjugated verb to the **end**:

- *Ich bleibe zu Hause, weil ich krank **bin**.*  
- *Ich weiß, dass er kommt.*

(You will expand this later.)

## Sample transformations

Statement: *Du kommst morgen.*  
Yes/no: *Kommst du morgen?*  
W-question: *Wann kommst du?*  
Negative: *Du kommst morgen nicht.* / *Ich habe keine Zeit.*

## Summary

- Statements: conjugated verb in **position 2**.  
- Yes/no questions: verb in **position 1**.  
- W-questions: W-word + verb.  
- *kein* for indefinite nouns; *nicht* for almost everything else.`,
    keyVocab: [
      "nicht",
      "kein",
      "wo",
      "was",
      "wann",
      "warum",
      "wie",
      "wer",
      "weil",
    ],
    exercises: [
      {
        type: "translate",
        question: "I don't understand",
        answer: "Ich verstehe nicht",
      },
      {
        type: "fill",
        question: "_____ du in Berlin? (wohnen, yes/no question)",
        answer: "Wohnst",
      },
      {
        type: "multiple",
        question: "Correct negation of 'Ich habe ein Auto':",
        options: ["Ich habe nicht ein Auto", "Ich habe kein Auto", "Ich nicht habe ein Auto"],
        answer: "Ich habe kein Auto",
      },
    ],
  },

  {
    id: "daily-routine",
    title: "Daily Routine",
    titleDe: "Der Tagesablauf",
    level: "intermediate",
    order: 9,
    description:
      "Describe a typical day using separable verbs, time expressions, and clear sequencing.",
    objectives: [
      "Use common separable verbs (aufstehen, ankommen, einkaufen…)",
      "Place the separable prefix at the end in present statements",
      "Describe a full day from morning to night",
      "Use time expressions and sequence words",
    ],
    content: `## Separable verbs in daily life

Many routine verbs have a **stressed prefix** that splits off in present (and simple past) main clauses:

| Infinitive | Meaning | Present example |
|------------|---------|-----------------|
| aufstehen | to get up | Ich stehe um 7 Uhr **auf**. |
| ankommen | to arrive | Der Bus kommt um 8 **an**. |
| einkaufen | to shop | Wir kaufen im Supermarkt **ein**. |
| aufhören | to stop | Er hört um 5 Uhr **auf**. |
| anfangen | to begin | Der Kurs fängt um 9 **an**. |
| mitkommen | to come along | Kommst du **mit**? |
| fernsehen | to watch TV | Abends sehe ich **fern**. |
| stattfinden | to take place | Das Konzert findet heute **statt**. |

In the infinitive and in subordinate clauses the parts stay together: *Ich will aufstehen. … weil ich früh aufstehe.*

## Other useful routine verbs

waschen, duschen, frühstücken, arbeiten, lernen, kochen, essen, trinken, lesen, schlafen, gehen, fahren, kommen, bleiben, treffen, telefonieren, aufräumen

Reflexive examples:

- *Ich wasche **mich**.*  
- *Ich ziehe **mich** an.* (*sich anziehen*)  
- *Ich fühle **mich** gut.*

## Sample routine

*Ich stehe um 6:30 Uhr auf. Zuerst dusche ich und ziehe mich an. Um 7 Uhr frühstücke ich. Dann fahre ich mit der U-Bahn zur Arbeit. Ich fange um 9 Uhr an und höre um 17 Uhr auf. Am Abend koche ich, sehe fern oder treffe Freunde. Gegen 23 Uhr gehe ich ins Bett.*

## Time expressions

morgens, nachmittags, abends, nachts,  
um … Uhr, gegen … Uhr, von … bis …,  
jeden Tag, am Montag, am Wochenende,  
zuerst, dann, danach, später, zum Schluss

## Sequence words

- **Zuerst** stehe ich auf.  
- **Dann** dusche ich.  
- **Danach** frühstücke ich.  
- **Später** gehe ich zur Arbeit.  
- **Zum Schluss** gehe ich schlafen.

## Negation and questions with separable verbs

- *Ich stehe am Wochenende **nicht** früh auf.*  
- *Stehst du immer um 6 Uhr auf?*  
- *Wann fängt der Film an?*

## Summary

- Separable prefix → end of the clause in present main clauses.  
- Build a personal routine paragraph with *um … Uhr* and sequence words.  
- Combine with *sich waschen / sich anziehen* for morning actions.`,
    keyVocab: [
      "aufstehen",
      "ankommen",
      "anfangen",
      "aufhören",
      "einkaufen",
      "fernsehen",
      "morgens",
      "abends",
      "zuerst",
      "dann",
    ],
    exercises: [
      {
        type: "fill",
        question: "Ich _____ um 6 Uhr _____. (aufstehen)",
        answer: "stehe ... auf",
      },
      {
        type: "translate",
        question: "The course begins at 9.",
        answer: "Der Kurs fängt um 9 Uhr an",
      },
      {
        type: "multiple",
        question: "Correct present form for 'I get up':",
        options: ["Ich aufstehe", "Ich stehe auf", "Ich steheauf"],
        answer: "Ich stehe auf",
      },
    ],
  },

  {
    id: "perfekt-lesson",
    title: "Talking about the Past (Perfekt)",
    titleDe: "Über die Vergangenheit sprechen",
    level: "intermediate",
    order: 10,
    description:
      "Express completed past actions with the Perfekt, choose haben or sein, form past participles, and place them correctly at the end of the clause.",
    objectives: [
      "Form the Perfekt with haben and sein",
      "Choose the correct auxiliary for common verbs",
      "Form regular and major irregular past participles",
      "Put the past participle at the end of the main clause",
    ],
    content: `## What is the Perfekt?

The **Perfekt** is the default spoken past tense for completed actions:

- *Gestern **habe** ich einen Film **gesehen**.*  
- *Wir **sind** nach Berlin **gefahren**.*

## Structure

**Present of haben/sein + past participle (at the end)**

## Regular past participles

| Type | Pattern | Examples |
|------|---------|----------|
| weak (-en verbs often) | ge- + stem + -t | gemacht, gelernt, gewohnt |
| strong | ge- + stem (often changed) + -en | gesprochen, geschrieben, genommen |
| separable | prefix + ge- + stem | aufgestanden, angekommen |
| inseparable (be-, ver-, er-…) | no ge- | besucht, verstanden, erklärt |

If the stem ends in -d/-t, weak verbs insert **e**: *gearbeitet, geöffnet*.

## Irregular participles to learn early

gemacht, gesagt, gehört, gearbeitet, gelernt,  
gesprochen, geschrieben, gelesen, gesehen, genommen, gegeben, gegessen, getrunken,  
gegangen, gekommen, gefahren, geflogen, geblieben, gewesen, geworden,  
gedacht, gebracht, gekauft, gefunden, geholfen

## Haben or sein?

### Haben (default)

Most verbs, especially with a direct object: *essen, sehen, machen, kaufen, lesen, treffen*…

### Sein

1. Verbs of **motion** toward a destination: *gehen, kommen, fahren, fliegen, reisen, laufen…*  
2. Verbs of **change of state**: *aufwachen, sterben, werden, einschlafen…*  
3. *sein, bleiben, werden, gelingen, passieren…*

Rule of thumb: if the verb answers “where to / change of condition” without a direct object, try **sein**.

## Word order

- *Ich habe gestern lange **gearbeitet**.*  
- *Bist du mit dem Zug **gekommen**?*  
- *Wir haben das Museum **nicht besucht**.*  
- *Er ist um 10 Uhr **angekommen**.*

In subordinate clauses both auxiliary and participle sit at the end:  
*… weil ich gestern gearbeitet habe.*

## Sample paragraph

*Am Samstag bin ich früh aufgestanden. Ich habe gefrühstückt und bin dann in die Stadt gefahren. Dort habe ich Freunde getroffen. Wir haben zu Mittag gegessen und einen langen Spaziergang gemacht. Abends bin ich nach Hause gekommen und habe einen Film gesehen.*

## Summary

- Perfekt = *haben/sein* (present) + participle at the end.  
- Motion/change → often **sein**; everything else → **haben**.  
- Learn irregular participles of the top verbs by heart.  
- Separable: *aufgestanden*; inseparable: *verstanden* (no ge-).`,
    keyVocab: [
      "haben",
      "sein",
      "gemacht",
      "gegangen",
      "gesehen",
      "gekommen",
      "gefahren",
      "gewesen",
      "aufgestanden",
    ],
    exercises: [
      {
        type: "multiple",
        question: "Which auxiliary for 'gehen'?",
        options: ["haben", "sein"],
        answer: "sein",
      },
      {
        type: "fill",
        question: "Gestern _____ ich einen Film _____. (sehen)",
        answer: "habe ... gesehen",
      },
      {
        type: "multiple",
        question: "Past participle of 'aufstehen':",
        options: ["gestanden auf", "aufgestanden", "aufgesteht"],
        answer: "aufgestanden",
      },
      {
        type: "translate",
        question: "We drove to Berlin.",
        answer: "Wir sind nach Berlin gefahren",
      },
    ],
  },

  {
    id: "modals-lesson",
    title: "Modal Verbs",
    titleDe: "Modalverben",
    level: "intermediate",
    order: 11,
    description:
      "Express ability, obligation, permission, and desire with können, müssen, wollen, dürfen, sollen, and mögen/möchten.",
    objectives: [
      "Conjugate the six modal verbs in the present",
      "Use modal + infinitive at the end of the clause",
      "Distinguish müssen vs sollen vs dürfen",
      "Make polite requests with möchten",
    ],
    content: `## The six modals

| Infinitive | Core meaning |
|------------|--------------|
| können | can / be able to / know how to |
| müssen | must / have to |
| wollen | want to |
| dürfen | may / be allowed to |
| sollen | should / ought to / be supposed to |
| mögen | like (often *möchten* = would like) |

## Present forms (singular is irregular)

|  | können | müssen | wollen | dürfen | sollen | mögen |
|--|--------|--------|--------|--------|--------|-------|
| ich | kann | muss | will | darf | soll | mag |
| du | kannst | musst | willst | darfst | sollst | magst |
| er/sie/es | kann | muss | will | darf | soll | mag |
| wir | können | müssen | wollen | dürfen | sollen | mögen |
| ihr | könnt | müsst | wollt | dürft | sollt | mögt |
| sie/Sie | können | müssen | wollen | dürfen | sollen | mögen |

## Structure: modal + infinitive at the end

- *Ich **kann** Deutsch **sprechen**.*  
- *Du **musst** heute **arbeiten**.*  
- *Wir **wollen** ins Kino **gehen**.*  
- *Man **darf** hier nicht **rauchen**.*  
- *Ihr **sollt** das Buch **lesen**.*

No *zu* before the infinitive after modals.

## Nuances

- **müssen** — internal/external necessity: *Ich muss gehen.*  
- **sollen** — duty, recommendation, reported expectation: *Du sollst mehr schlafen. Er soll krank sein.* (he is said to be ill)  
- **dürfen** — permission: *Darf ich fragen?*  
- **nicht dürfen** — prohibition: *Du darfst das nicht machen.*  
- **wollen** — strong will / intention  
- **möchten** — polite wish (subjunctive form of mögen): *Ich möchte einen Kaffee.*

## Negation and questions

- *Ich kann **nicht** kommen.*  
- *Muss ich das machen?*  
- *Was willst du trinken?*  
- *Dürfen wir hier parken?*

## Sample dialogue

— Möchtest du heute Abend mitkommen?  
— Ich möchte, aber ich muss noch arbeiten.  
— Wann kannst du?  
— Morgen darf ich früher gehen. Dann können wir uns treffen.

## Summary

- Six modals; irregular singular present.  
- Conjugated modal in position 2; second verb as **infinitive at the end**.  
- *möchten* for polite “would like”.  
- *nicht dürfen* = must not (prohibition).`,
    keyVocab: [
      "können",
      "müssen",
      "wollen",
      "dürfen",
      "sollen",
      "möchten",
      "ich kann",
      "ich muss",
      "ich möchte",
    ],
    exercises: [
      {
        type: "translate",
        question: "I can speak German",
        answer: "Ich kann Deutsch sprechen",
      },
      {
        type: "fill",
        question: "_____ ich hier parken? (dürfen)",
        answer: "Darf",
      },
      {
        type: "multiple",
        question: "Polite 'I would like a coffee':",
        options: ["Ich will einen Kaffee", "Ich möchte einen Kaffee", "Ich mag einen Kaffee"],
        answer: "Ich möchte einen Kaffee",
      },
    ],
  },

  {
    id: "food-restaurant",
    title: "Food & Ordering in a Restaurant",
    titleDe: "Essen und im Restaurant",
    level: "beginner",
    order: 12,
    description:
      "Build practical food and drink vocabulary and the polite phrases needed to order, understand a simple menu, and pay in a German-speaking restaurant.",
    objectives: [
      "Name common foods, drinks, and meals",
      "Order politely with ich möchte / ich hätte gern",
      "Ask for recommendations and the bill",
      "Use appropriate formal address with staff",
    ],
    content: `## Meals

| German | English |
|--------|---------|
| das Frühstück | breakfast |
| das Mittagessen | lunch |
| das Abendessen | dinner |
| die Vorspeise | starter |
| die Hauptspeise / das Hauptgericht | main course |
| der Nachtisch / das Dessert | dessert |
| die Speisekarte | menu |
| das Tagesmenü | set menu of the day |

## Core food vocabulary

**Staples:** das Brot, die Brezel, das Brötchen, die Butter, die Marmelade, der Käse, das Ei, der Reis, die Nudeln, die Kartoffeln  

**Proteins:** das Hähnchen, das Fleisch, das Rindfleisch, das Schweinefleisch, der Fisch, die Wurst  

**Fruit & vegetables:** der Apfel, die Banane, die Orange, die Tomate, der Salat, das Gemüse, die Zwiebel  

**Drinks:** das Wasser (still / mit Kohlensäure), der Kaffee, der Tee, die Milch, der Saft, das Bier, der Wein (rot / weiß)  

**Taste:** lecker, gut, süß, salzig, scharf, warm, kalt, frisch  

## Essential restaurant phrases

### Arriving

- *Guten Tag, einen Tisch für zwei, bitte.*  
- *Haben Sie einen Tisch auf der Terrasse?*  
- *Ich habe reserviert. Der Name ist…*

### Ordering

- *Ich möchte…* / *Ich hätte gern…*  
- *Für mich bitte…*  
- *Was empfehlen Sie?*  
- *Was gibt es als Dessert?*  
- *Noch etwas Brot, bitte.*  
- *Für mich nichts mehr, danke.*

### Paying

- *Die Rechnung, bitte.*  
- *Können wir mit Karte zahlen?*  
- *Zusammen oder getrennt?*  
- *Stimmt so.* (keep the change)

## Model dialogue

— Guten Abend.  
— Guten Abend. Einen Tisch für zwei, bitte.  
— Hier entlang. Die Speisekarte, bitte.  
— Ich hätte gern den Salat und das Hähnchen.  
— Und Sie?  
— Für mich die Suppe und den Fisch, bitte.  
— Möchten Sie etwas trinken?  
— Ein Mineralwasser und ein Glas Rotwein, bitte.  
— …  
— Die Rechnung, bitte.  
— Zusammen?  
— Ja, mit Karte, bitte. Vielen Dank.  
— Bitte schön. Schönen Abend noch!

## Etiquette

- Greet with *Guten Tag/Abend* before ordering.  
- Use **Sie** with waitstaff.  
- *Bitte* and *Danke* should appear often.  
- Service charge customs vary; rounding up or small tip is common in restaurants.  
- Tap water is not always free; asking for *Leitungswasser* is sometimes possible, otherwise order *Mineralwasser*.

## Useful patterns

- *Ich möchte + einen/eine/ein + noun*  
- *Ich hätte gern + …*  
- *Haben Sie…?*  
- *Ich bin Allergiker/Allergikerin.* / *Ich vertrage kein…*  
- *Ich bin Vegetarier/Vegetarierin.*

## Summary

- Learn meal names, staples, and drinks.  
- Order with *Ich möchte* or *Ich hätte gern*.  
- Master *Die Rechnung, bitte* and payment questions.  
- Formal politeness is part of the language in service contexts.`,
    keyVocab: [
      "Ich möchte",
      "Die Rechnung",
      "bitte",
      "lecker",
      "das Brot",
      "der Käse",
      "der Kaffee",
      "das Wasser",
      "die Speisekarte",
      "der Kellner",
    ],
    exercises: [
      {
        type: "translate",
        question: "The bill, please",
        answer: "Die Rechnung bitte",
      },
      {
        type: "fill",
        question: "Ich _____ gern einen Kaffee. (hätte)",
        answer: "hätte",
      },
      {
        type: "multiple",
        question: "Most polite order phrase:",
        options: ["Gib mir einen Kaffee", "Ich möchte einen Kaffee", "Kaffee für mich"],
        answer: "Ich möchte einen Kaffee",
      },
    ],
  },
];

export const getLessonById = (id: string) =>
  lessons.find((l) => l.id === id);

export const getLessonsByLevel = (level: string) =>
  lessons.filter((l) => l.level === level);
