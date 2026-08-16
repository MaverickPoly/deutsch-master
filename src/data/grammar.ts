import { GrammarTopic } from "./types";

export const grammarTopics: GrammarTopic[] = [
  {
    id: "articles-gender",
    title: "Articles & Gender (der/die/das)",
    titleDe: "Artikel und Genus",
    category: "Nouns",
    difficulty: "beginner",
    summary: "Every German noun has a gender: masculine (der), feminine (die), or neuter (das). Articles change with case.",
    content: `## Definite Articles (the)

| Case | Masculine | Feminine | Neuter | Plural |
|------|-----------|----------|--------|--------|
| Nominative | **der** | **die** | **das** | **die** |
| Accusative | **den** | **die** | **das** | **die** |
| Dative | **dem** | **der** | **dem** | **den** |
| Genitive | **des** | **der** | **des** | **der** |

## Indefinite Articles (a/an)

| Case | Masculine | Feminine | Neuter |
|------|-----------|----------|--------|
| Nominative | **ein** | **eine** | **ein** |
| Accusative | **einen** | **eine** | **ein** |
| Dative | **einem** | **einer** | **einem** |
| Genitive | **eines** | **einer** | **eines** |

### Gender tips (not rules)
- **-ung, -heit, -keit, -schaft, -ion** → usually feminine
- **-chen, -lein** (diminutives) → always neuter
- **-ismus, -ling** → usually masculine
- Days, months, seasons, most weather → masculine
- Always learn nouns with their article: *der Tisch, die Lampe, das Buch*`,
    examples: [
      { de: "Der Mann liest das Buch.", en: "The man is reading the book." },
      { de: "Ich sehe den Mann.", en: "I see the man. (accusative)" },
      { de: "Eine Frau trinkt einen Kaffee.", en: "A woman is drinking a coffee." },
    ],
    tips: [
      "There is no reliable rule for gender — memorize with the article.",
      "Plural definite article is always *die* in nominative/accusative.",
    ],
  },
  {
    id: "cases",
    title: "The Four Cases",
    titleDe: "Die vier Fälle",
    category: "Nouns",
    difficulty: "beginner",
    summary: "German has four cases that change articles, pronouns, and adjective endings.",
    content: `## Overview

| Case | Main function | Question |
|------|---------------|----------|
| **Nominative** | Subject | Wer? Was? |
| **Accusative** | Direct object | Wen? Was? |
| **Dative** | Indirect object | Wem? |
| **Genitive** | Possession | Wessen? |

### When to use which
- **Nominative**: the doer of the action — *Der Hund bellt.*
- **Accusative**: the thing affected — *Ich sehe den Hund.*
- **Dative**: the recipient — *Ich gebe dem Hund einen Knochen.*
- **Genitive**: of / belonging to — *Das ist das Haus des Mannes.*

### Prepositions that govern cases
- Accusative only: durch, für, gegen, ohne, um
- Dative only: aus, bei, mit, nach, seit, von, zu
- Two-way (location = dative, direction = accusative): in, an, auf, über, unter, vor, hinter, neben, zwischen`,
    examples: [
      { de: "Der Junge gibt der Frau das Buch.", en: "The boy gives the woman the book. (nom / dat / acc)" },
      { de: "Ich gehe in die Schule. (direction)", en: "I go into the school. (accusative)" },
      { de: "Ich bin in der Schule. (location)", en: "I am in the school. (dative)" },
    ],
    tips: [
      "Start by mastering nominative and accusative; add dative next.",
      "Many learners find case charts the most useful single study tool.",
    ],
  },
  {
    id: "sein-haben",
    title: "Present Tense: Sein & Haben",
    titleDe: "Präsens: sein und haben",
    category: "Verbs",
    difficulty: "beginner",
    summary: "The two most important irregular verbs. Learn them by heart.",
    content: `## Sein (to be)

| Pronoun | Conjugation |
|---------|-------------|
| ich | **bin** |
| du | **bist** |
| er/sie/es | **ist** |
| wir | **sind** |
| ihr | **seid** |
| sie/Sie | **sind** |

## Haben (to have)

| Pronoun | Conjugation |
|---------|-------------|
| ich | **habe** |
| du | **hast** |
| er/sie/es | **hat** |
| wir | **haben** |
| ihr | **habt** |
| sie/Sie | **haben** |

### Uses
- **Sein**: identity, nationality, profession, location, with adjectives.
- **Haben**: possession, age (*Ich bin 25 Jahre alt* — actually uses *sein* for age!), many expressions (*Hunger haben, Durst haben*).
- Both are auxiliaries for the perfect tense.`,
    examples: [
      { de: "Ich bin Student.", en: "I am a student." },
      { de: "Sie ist Deutsch.", en: "She is German." },
      { de: "Ich habe einen Hund.", en: "I have a dog." },
      { de: "Wir haben Hunger.", en: "We are hungry." },
    ],
    tips: [
      "Age uses *sein*: *Ich bin 30 Jahre alt.*",
      "Weather often uses *es ist* or *es gibt*.",
    ],
  },
  {
    id: "present-regular",
    title: "Present Tense of Regular Verbs",
    titleDe: "Präsens regelmäßiger Verben",
    category: "Verbs",
    difficulty: "beginner",
    summary: "Most German verbs follow a predictable pattern in the present.",
    content: `## Pattern (machen – to do/make)

Stem: **mach-**

| Pronoun | Ending | Form |
|---------|--------|------|
| ich | **-e** | mache |
| du | **-st** | machst |
| er/sie/es | **-t** | macht |
| wir | **-en** | machen |
| ihr | **-t** | macht |
| sie/Sie | **-en** | machen |

### Stem changes (strong verbs)
Many common verbs change the stem vowel in **du** and **er/sie/es**:
- sprechen → du spr**i**chst, er spr**i**cht
- sehen → du s**ie**hst, er s**ie**ht
- geben → du g**i**bst, er g**i**bt
- fahren → du f**ä**hrst, er f**ä**hrt
- schlafen → du schl**ä**fst, er schl**ä**ft

### Modal verbs
können, müssen, wollen, dürfen, sollen, mögen — irregular and very important.`,
    examples: [
      { de: "Ich lerne Deutsch.", en: "I learn / am learning German." },
      { de: "Er spricht gut Deutsch.", en: "He speaks German well." },
      { de: "Wir arbeiten heute.", en: "We are working today." },
    ],
    tips: [
      "The -en ending for wir/sie/Sie is the same as the infinitive.",
      "Memorize the stem-changing verbs early — they are high frequency.",
    ],
  },
  {
    id: "word-order",
    title: "Word Order (V2 & Subordinate Clauses)",
    titleDe: "Wortstellung",
    category: "Sentence Structure",
    difficulty: "beginner",
    summary: "German has strict word-order rules: verb-second in main clauses, verb-final in subordinate clauses.",
    content: `## Main clauses – Verb Second (V2)
The conjugated verb is always in **second position**.

- *Ich lerne Deutsch.* (Subject first)
- *Heute lerne ich Deutsch.* (Time first → verb still 2nd)
- *Deutsch lerne ich heute.* (Object first)

## Yes/No questions
Verb first: *Lernst du Deutsch?*

## W-questions
Question word first, then verb: *Was lernst du?*

## Subordinate clauses
Conjunctions like **weil, dass, wenn, obwohl** send the conjugated verb to the **end**:

- *Ich lerne Deutsch, weil es wichtig **ist**.*
- *Ich weiß, dass er kommt.*

## Perfect tense
Past participle goes to the end:
*Ich habe gestern ein Buch **gelesen**.*`,
    examples: [
      { de: "Morgen gehe ich ins Kino.", en: "Tomorrow I am going to the cinema." },
      { de: "Ich bleibe zu Hause, weil ich krank bin.", en: "I am staying home because I am sick." },
    ],
    tips: [
      "Train yourself to look for the conjugated verb in second position.",
      "In long sentences, the final verb is easy to miss — practice listening for it.",
    ],
  },
  {
    id: "negation",
    title: "Negation: nicht & kein",
    titleDe: "Negation: nicht und kein",
    category: "Sentence Structure",
    difficulty: "beginner",
    summary: "Use *kein* to negate nouns with articles; use *nicht* for almost everything else.",
    content: `## Kein
Negates nouns that would take *ein* or no article (indefinite):

- *Ich habe ein Auto.* → *Ich habe **kein** Auto.*
- *Das ist ein Problem.* → *Das ist **kein** Problem.*

*Kein* declines like *ein* (keinen, keinem, keiner…).

## Nicht
Negates verbs, adjectives, adverbs, definite nouns, and whole clauses:

- *Ich **schlafe nicht**.*
- *Das ist **nicht** gut.*
- *Ich gehe **nicht** ins Kino.*
- *Das ist **nicht** der Mann.*

### Position of nicht
Usually before the element it negates, or near the end of the clause if negating the whole verb phrase.`,
    examples: [
      { de: "Ich habe keinen Hunger.", en: "I am not hungry." },
      { de: "Er kommt nicht.", en: "He is not coming." },
      { de: "Das ist nicht mein Buch.", en: "That is not my book." },
    ],
    tips: [
      "When in doubt between *kein* and *nicht*: if you could say 'a/any' in English, use *kein*.",
    ],
  },
  {
    id: "questions",
    title: "Forming Questions",
    titleDe: "Fragesätze",
    category: "Sentence Structure",
    difficulty: "beginner",
    summary: "Yes/no questions invert subject and verb; W-questions put the question word first.",
    content: `## Yes/No questions
Put the conjugated verb first:

- *Kommst du?*
- *Ist das dein Buch?*
- *Haben Sie Zeit?*

## W-questions
Question word + verb + rest:

| German | English |
|--------|---------|
| wer | who |
| was | what |
| wo | where |
| wann | when |
| wie | how |
| warum | why |
| wohin | where to |
| woher | where from |
| welcher/welche/welches | which |
| wie viel / wie viele | how much / how many |

### Formal vs informal
- *Wie heißt du?* (informal)
- *Wie heißen Sie?* (formal)`,
    examples: [
      { de: "Wo wohnst du?", en: "Where do you live?" },
      { de: "Was machst du?", en: "What are you doing?" },
      { de: "Warum lernst du Deutsch?", en: "Why are you learning German?" },
    ],
    tips: ["Intonation rises at the end of yes/no questions.", "In writing, questions always end with a question mark."],
  },
  {
    id: "possessives",
    title: "Possessive Articles",
    titleDe: "Possessivartikel",
    category: "Pronouns & Determiners",
    difficulty: "beginner",
    summary: "Mein, dein, sein… they decline like *ein* and agree with the owned noun.",
    content: `## Forms (nominative)

| Owner | Masculine/Neuter | Feminine/Plural |
|-------|------------------|-----------------|
| ich | mein | meine |
| du | dein | deine |
| er | sein | seine |
| sie (she) | ihr | ihre |
| es | sein | seine |
| wir | unser | unsere |
| ihr | euer | eure |
| sie/Sie | ihr/Ihr | ihre/Ihre |

They take the same endings as *ein* in other cases (*meinen, meinem, meiner*…).

### Important
Agreement is with the **owned** noun, not the owner:
*Sein Buch* = his book **or** her book (the book is neuter).`,
    examples: [
      { de: "Das ist mein Auto.", en: "That is my car." },
      { de: "Wo ist deine Tasche?", en: "Where is your bag?" },
      { de: "Ihr Name ist Anna.", en: "Her name is Anna. / Their name is Anna." },
    ],
    tips: ["Capital *Ihr* is the formal 'your'.", "Practice declining one possessive fully (mein through all cases)."],
  },
  {
    id: "perfect",
    title: "Present Perfect (Perfekt)",
    titleDe: "Das Perfekt",
    category: "Verbs",
    difficulty: "intermediate",
    summary: "The most common past tense in spoken German: haben/sein + past participle.",
    content: `## Formation
**haben** or **sein** (present) + past participle

### Past participles
- Regular: ge- + stem + -t → *gemacht, gelernt*
- Strong: ge- + stem (often changed) + -en → *gesprochen, geschrieben*
- Verbs with inseparable prefixes: no *ge-* → *besucht, erklärt*
- Verbs with separable prefixes: *ge-* between prefix and stem → *aufgestanden*

### Haben vs Sein
- **Sein** with verbs of movement and change of state: gehen, kommen, fahren, fliegen, aufstehen, sterben, werden, bleiben…
- **Haben** for almost everything else.

### Word order
Past participle at the end:
*Ich habe gestern einen Film gesehen.*
*Sie ist nach Berlin gefahren.*`,
    examples: [
      { de: "Ich habe Deutsch gelernt.", en: "I learned / have learned German." },
      { de: "Wir sind nach Hause gegangen.", en: "We went home." },
      { de: "Er hat das Buch gelesen.", en: "He read the book." },
    ],
    tips: [
      "In conversation, Perfekt is preferred over Präteritum for most verbs.",
      "Memorize the common strong participles early.",
    ],
  },
  {
    id: "modals",
    title: "Modal Verbs",
    titleDe: "Modalverben",
    category: "Verbs",
    difficulty: "intermediate",
    summary: "Können, müssen, wollen, dürfen, sollen, mögen — essential for expressing ability, obligation, desire.",
    content: `## The six modals

| Infinitive | Meaning | ich | du | er/sie/es |
|------------|---------|-----|----|-----------|
| können | can / be able | kann | kannst | kann |
| müssen | must / have to | muss | musst | muss |
| wollen | want to | will | willst | will |
| dürfen | may / be allowed | darf | darfst | darf |
| sollen | should / ought | soll | sollst | soll |
| mögen | like | mag | magst | mag |

Wir/ihr/sie forms are more regular: können, müsst, wollen…

### Structure
Modal is conjugated; main verb stays in **infinitive at the end**:
*Ich kann Deutsch sprechen.*
*Du musst lernen.*

### Möchten
*Möchten* (would like) is the subjunctive of *mögen* and is extremely common for polite requests:
*Ich möchte einen Kaffee.*`,
    examples: [
      { de: "Kannst du mir helfen?", en: "Can you help me?" },
      { de: "Ich muss jetzt gehen.", en: "I have to go now." },
      { de: "Wir möchten bestellen.", en: "We would like to order." },
    ],
    tips: ["Modals are irregular only in singular present forms.", "Practice the infinitive-at-the-end pattern until it feels natural."],
  },
  {
    id: "separable",
    title: "Separable & Inseparable Verbs",
    titleDe: "Trennbare und untrennbare Verben",
    category: "Verbs",
    difficulty: "intermediate",
    summary: "Many German verbs have prefixes that either split off or stay attached.",
    content: `## Separable prefixes
ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, zu-, zurück-…

In present and simple past the prefix goes to the **end**:
- *aufstehen* → *Ich stehe um 7 Uhr **auf**.*
- *ankommen* → *Der Zug kommt um 10 **an**.*

In the infinitive and past participle the prefix stays attached (with *ge-* in the middle for the participle):
- *Ich will aufstehen.*
- *Ich bin aufgestanden.*

## Inseparable prefixes
be-, emp-, ent-, er-, ge-, miss-, ver-, zer-…

Never separate:
- *verstehen* → *Ich verstehe dich.*
- *besuchen* → *Wir besuchen unsere Freunde.*

Past participle has no *ge-*: *verstanden, besucht*.`,
    examples: [
      { de: "Stehst du früh auf?", en: "Do you get up early?" },
      { de: "Ich verstehe die Frage nicht.", en: "I don't understand the question." },
      { de: "Wann kommt der Bus an?", en: "When does the bus arrive?" },
    ],
    tips: [
      "Stress falls on the separable prefix; inseparable prefixes are unstressed.",
      "When you learn a new verb, note whether its prefix is separable.",
    ],
  },
  {
    id: "adjective-endings",
    title: "Adjective Endings",
    titleDe: "Adjektivendungen",
    category: "Adjectives",
    difficulty: "intermediate",
    summary: "German adjectives take endings that depend on the article and the case/gender of the noun.",
    content: `## Three patterns

1. **After der/die/das** (definite): endings are relatively simple (-e, -en mostly)
2. **After ein/mein/kein**: endings carry more information (because the article doesn't show gender fully)
3. **No article**: adjective takes strong endings (like the definite article)

### After definite article (nominative)
- der gut**e** Mann
- die gut**e** Frau
- das gut**e** Kind
- die gut**en** Leute

### After indefinite article (nominative)
- ein gut**er** Mann
- eine gut**e** Frau
- ein gut**es** Kind

### Tip for learners
Focus first on nominative and accusative with *der* and *ein*. Add other cases gradually. Charts are your friend.`,
    examples: [
      { de: "Das ist ein schönes Haus.", en: "That is a beautiful house." },
      { de: "Ich habe den neuen Film gesehen.", en: "I saw the new film." },
      { de: "Mit einem alten Freund.", en: "With an old friend. (dative)" },
    ],
    tips: [
      "Don't try to memorize every ending at once — learn by pattern and exposure.",
      "Native speakers notice wrong endings, so gradual accuracy is worth it.",
    ],
  },
];

export const getGrammarById = (id: string) =>
  grammarTopics.find((t) => t.id === id);

export const getGrammarByCategory = (category: string) =>
  grammarTopics.filter((t) => t.category === category);
