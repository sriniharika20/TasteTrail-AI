from pathlib import Path
import json
import re
import unicodedata
from collections import defaultdict
from typing import Literal

import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel, Field
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = FastAPI(title="TasteTrail AI")

DATA_FILE = Path(__file__).parent / "dishes.json"

with DATA_FILE.open(encoding="utf-8") as file:
    dishes = json.load(file)


def normalize(value):
    value = unicodedata.normalize("NFKD", value.casefold())
    value = "".join(
        char for char in value
        if not unicodedata.combining(char)
    )
    return re.sub(r"[^a-z0-9]+", " ", value).strip()


# FLAVOUR VOCABULARY

FLAVOUR_SYNONYMS = {
    "savoury": ["savory", "umami"],
    "crispy": ["crisp", "crunchy"],
    "tangy": ["tart", "sour"],
    "smoky": ["smokey"],
    "garlicky": ["garlicy"],
    "herby": ["herbal"],
}


# INGREDIENT VOCABULARY

INGREDIENT_SYNONYMS = {
    "prawn": ["prawns", "shrimp", "shrimps"],
    "mutton": ["goat", "goat meat"],
    "egg": ["eggs"],
    "mushroom": ["mushrooms"],
    "potato": ["potatoes"],
    "tomato": ["tomatoes"],
    "chilli": ["chili", "chillies", "chilies"],
    "yogurt": ["yoghurt"],
    "scallion": [
        "scallions",
        "spring onion",
        "green onion"
    ],
}


# DISH TYPES

DISH_TYPES = {
    "pasta": [
        "spaghetti",
        "penne",
        "lasagne",
        "lasagna"
    ],
    "pizza": [],
    "risotto": [],
    "biryani": [],
    "soup": [],
    "salad": [],
    "burger": [],
    "sandwich": [],
    "taco": [],
    "burrito": [],
    "quesadilla": [],
    "enchilada": [],
    "curry": ["curries"],
    "kebab": [],
    "noodle": [],
    "dessert": [],
    "pancake": [],
    "pie": [],
    "bowl": [],
    "steak": [],
}


# COOKING STYLE VOCABULARY

STYLE_SYNONYMS = {
    "grilled": [
        "grill",
        "grilling",
        "barbecued",
        "bbq"
    ],
    "fried": ["fry", "deep fried"],
    "baked": ["bake", "oven baked"],
    "roasted": ["roast"],
    "steamed": ["steam"],
    "stir fried": ["stir fry"],
    "pan fried": ["pan fry"],
    "sauteed": ["saute"],
    "braising": ["braised"],
}


def plural_forms(term):
    forms = {term}

    if term.endswith("ies"):
        forms.add(term[:-3] + "y")

    elif term.endswith("oes"):
        forms.add(term[:-2])

    elif (
        term.endswith("s")
        and not term.endswith(("ss", "us"))
        and len(term) > 3
    ):
        forms.add(term[:-1])

    elif term.endswith("y") and len(term) > 2:
        forms.add(term[:-1] + "ies")

    else:
        forms.add(term + "s")

    return forms


def build_lexicon(values, synonyms, plurals=False):
    aliases = defaultdict(set)
    lookup = {}

    for key, alternatives in synonyms.items():

        canonical = normalize(key)

        for value in [key, *alternatives]:

            forms = (
                plural_forms(normalize(value))
                if plurals
                else {normalize(value)}
            )

            for form in forms:
                lookup[form] = canonical
                aliases[canonical].add(form)

    # Learn additional vocabulary from the catalogue.

    for value in sorted(set(values)):

        term = normalize(value)

        if not term:
            continue

        forms = (
            plural_forms(term)
            if plurals
            else {term}
        )

        canonical = next(
            (
                lookup[form]
                for form in sorted(forms)
                if form in lookup
            ),
            term
        )

        for form in forms:
            chosen = lookup.setdefault(
                form,
                canonical
            )

            aliases[chosen].add(form)

    pattern = re.compile(
        r"\b(?:"
        + "|".join(
            re.escape(word)
            for word in sorted(
                lookup,
                key=lambda word: (-len(word), word)
            )
        )
        + r")\b"
    )

    return lookup, aliases, pattern


ingredient_lookup, ingredient_aliases, ingredient_pattern = (
    build_lexicon(
        [
            item
            for dish in dishes
            for item in dish["ingredients"]
        ],
        INGREDIENT_SYNONYMS,
        plurals=True,
    )
)


flavour_lookup, _, flavour_pattern = build_lexicon(
    [
        item
        for dish in dishes
        for item in dish["flavours"]
    ],
    FLAVOUR_SYNONYMS,
)


style_lookup, _, style_pattern = build_lexicon(
    [
        dish["cookingStyle"]
        for dish in dishes
    ],
    STYLE_SYNONYMS,
)


type_lookup, type_aliases, type_pattern = (
    build_lexicon(
        [],
        DISH_TYPES,
        plurals=True
    )
)


# UNDERSTAND CUSTOMER PREFERENCES

def extract_features(text, lookup, pattern):

    positive = set()
    negative = set()
    negative_spans = []

    previous_negative = False
    previous_end = 0

    for match in pattern.finditer(text):

        term = lookup[match.group()]

        before = text[
            max(0, match.start() - 80):match.start()
        ]

        after = text[match.end():]

        negated = bool(
            re.search(
                r"\b(?:no|without|avoid|excluding|exclude|dislike|hate|except|"
                r"free of|not|don t like|do not like|don t want|do not want)"
                r"\s+(?:(?:any|some|very|too|the|a|much|really|like|want|"
                r"eat|food|foods|dish|dishes|with)\s+){0,4}$",
                before
            )
        ) or bool(
            re.match(r"\s+free\b", after)
        )

        gap = text[
            previous_end:match.start()
        ]

        if previous_negative and re.fullmatch(
            r"\s*(?:(?:and|or)\s+)?",
            gap
        ):
            negated = True

        if negated:

            negative.add(term)

            negative_spans.append(
                match.span()
            )

        else:
            positive.add(term)

        previous_negative = negated
        previous_end = match.end()

    return (
        positive - negative,
        negative,
        negative_spans
    )


# SPICE LEVEL UNDERSTANDING

def preferred_spice(text):

    strict_mild = bool(
        re.search(
            r"\b(?:only mild|not spicy|no spicy|avoid spicy|without spice|no hot spice|no spice)\b",
            text
        )
    )

    if strict_mild or re.search(
        r"\b(?:mild|mildly|not too spicy|not very spicy|less spicy|low spice)\b",
        text
    ):
        return "Mild", strict_mild

    if re.search(
        r"\b(?:medium|moderate|moderately)\b",
        text
    ):
        return "Medium", False

    if re.search(
        r"\b(?:spicy|high spice|very hot|hot and spicy|hot(?! dog))\b",
        text
    ):
        return "High", False

    return None, False


# TF-IDF MACHINE LEARNING MODEL

def dish_text(dish):

    return " ".join([
        dish["name"],
        dish["description"],
        dish["category"],
        dish["spiceLevel"],
        dish["cookingStyle"],
        " ".join(dish["ingredients"]),
        " ".join(dish["flavours"]),
    ])


vectorizer = TfidfVectorizer(
    stop_words="english",
    ngram_range=(1, 2),
)


dish_vectors = vectorizer.fit_transform(
    [
        dish_text(dish)
        for dish in dishes
    ]
)


dish_index = {
    dish["id"]: index
    for index, dish in enumerate(dishes)
}


# INGREDIENT MATCHING

def ingredient_has(dish, term):

    aliases = ingredient_aliases[term]

    extra = {
        "cheese": {
            "mozzarella",
            "parmesan",
            "cheddar",
            "feta",
            "ricotta",
            "gouda",
            "pecorino",
            "cream cheese"
        },

        "fish": {
            "salmon",
            "tuna",
            "cod",
            "tilapia",
            "mackerel",
            "sardine",
            "anchovy",
            "snapper",
            "trout"
        },

        "chilli": {
            "red chilli",
            "green chilli",
            "chilli powder",
            "jalapeno",
            "jalapenos",
            "chipotle"
        },
    }

    aliases = (
        set(aliases)
        | extra.get(term, set())
    )

    pattern = re.compile(
        r"\b(?:"
        + "|".join(
            re.escape(alias)
            for alias in sorted(
                aliases,
                key=lambda alias: (
                    -len(alias),
                    alias
                )
            )
        )
        + r")\b"
    )

    for ingredient in [
        *dish["ingredients"],
        dish["name"]
    ]:

        value = normalize(ingredient)

        if any(
            re.search(
                r"\b"
                + re.escape(alias)
                + r"\s+free\b",
                value
            )
            for alias in aliases
        ):
            continue

        if pattern.search(value):
            return True

    return False


def dish_type_has(dish, term):

    category = normalize(dish["category"])
    name = normalize(dish["name"])

    for alias in type_aliases[term]:

        pattern = (
            r"\b"
            + re.escape(alias)
            + r"\b"
        )

        if (
            re.search(pattern, category)
            or re.search(pattern, name)
        ):
            return True

    return False


def style_matches(actual, wanted):

    return actual == wanted or (
        wanted == "fried"
        and "fried" in actual.split()
    )


def flavour_set(dish):

    return {
        flavour_lookup.get(
            normalize(value),
            normalize(value)
        )
        for value in dish["flavours"]
    }


def style_of(dish):

    style = normalize(dish["cookingStyle"])

    return style_lookup.get(
        style,
        style
    )


def ingredient_set(dish):

    return {
        ingredient_lookup.get(
            normalize(value),
            normalize(value)
        )
        for value in dish["ingredients"]
    }


DISH_FLAVOURS = [
    flavour_set(dish)
    for dish in dishes
]


DISH_INGREDIENTS = [
    ingredient_set(dish)
    for dish in dishes
]


DISH_STYLES = [
    style_of(dish)
    for dish in dishes
]


SPICE_LEVELS = {
    "Mild": 0,
    "Medium": 1,
    "High": 2
}


# API REQUEST MODEL

class RecommendationRequest(BaseModel):

    country: str
    diet: str

    exploreOtherCountries: bool = False

    explorationMode: Literal[
        "comfort",
        "explore",
        "surprise"
    ] = "comfort"

    preferences: str = ""

    excludeIds: list[int] = Field(
        default_factory=list
    )

    likedIds: list[int] = Field(
        default_factory=list
    )

    dislikedIds: list[int] = Field(
        default_factory=list
    )

    limit: int = Field(
        default=5,
        ge=1,
        le=10
    )


# CUSTOMER TASTE SIMILARITY

def overlap(left, right):

    union = left | right

    return (
        len(left & right) / len(union)
        if union
        else 0.0
    )


def feedback_similarity(ids):

    indexes = [
        dish_index[item]
        for item in sorted(set(ids))
        if item in dish_index
    ]

    if not indexes:

        return (
            np.zeros(len(dishes)),
            [None] * len(dishes),
            False
        )

    lexical = cosine_similarity(
        dish_vectors,
        dish_vectors[indexes]
    )

    scores = np.zeros(len(dishes))
    closest = []

    for i, dish in enumerate(dishes):

        affinities = []

        for column, j in enumerate(indexes):

            other = dishes[j]

            spice_match = (
                dish["spiceLevel"]
                == other["spiceLevel"]
            )

            affinity = (
                0.45 * float(lexical[i, column])

                + 0.30 * overlap(
                    DISH_FLAVOURS[i],
                    DISH_FLAVOURS[j]
                )

                + 0.15 * overlap(
                    DISH_INGREDIENTS[i],
                    DISH_INGREDIENTS[j]
                )

                + 0.05 * float(spice_match)

                + 0.05 * float(
                    DISH_STYLES[i]
                    == DISH_STYLES[j]
                )
            )

            affinities.append(
                (affinity, j)
            )

        affinities.sort(
            key=lambda item: item[0],
            reverse=True
        )

        best = affinities[:3]

        scores[i] = (
            0.7 * best[0][0]
            + 0.3 * (
                sum(item[0] for item in best)
                / len(best)
            )
        )

        closest.append(
            dishes[best[0][1]]["name"]
        )

    return scores, closest, True


# NEW FEATURE:
# PERSONALIZED FOOD NOVELTY

def novelty_against_profile(index, liked_indexes):

    known_flavours = set().union(
        *(
            DISH_FLAVOURS[j]
            for j in liked_indexes
        )
    )

    known_ingredients = set().union(
        *(
            DISH_INGREDIENTS[j]
            for j in liked_indexes
        )
    )

    known_styles = {
        DISH_STYLES[j]
        for j in liked_indexes
    }

    new_flavours = (
        DISH_FLAVOURS[index]
        - known_flavours
    )

    new_ingredients = (
        DISH_INGREDIENTS[index]
        - known_ingredients
    )

    new_style = (
        DISH_STYLES[index]
        not in known_styles
    )

    novelty = (
        0.50
        * len(new_flavours)
        / max(1, len(DISH_FLAVOURS[index]))

        + 0.30
        * len(new_ingredients)
        / max(1, len(DISH_INGREDIENTS[index]))

        + 0.20 * float(new_style)
    )

    explanation = []

    if new_flavours:

        explanation.append(
            "Beyond your liked flavour profiles: "
            + ", ".join(
                sorted(new_flavours)
            )
        )

    if new_style:

        explanation.append(
            "Different cooking style from your liked dishes: "
            + dishes[index]["cookingStyle"]
        )

    if new_ingredients:

        explanation.append(
            "Ingredients not listed in your liked dishes: "
            + ", ".join(
                sorted(new_ingredients)
            )
        )

    if not explanation:

        explanation.append(
            "Familiar catalogued flavours, ingredients and cooking style"
        )

    return round(novelty * 100), explanation


# HEALTH CHECK API

@app.get("/health")
def health():

    return {
        "message": "TasteTrail AI service is running",
        "totalDishes": len(dishes)
    }


# MAIN RECOMMENDATION API

@app.post("/recommend")
def recommend(request: RecommendationRequest):

    preferences = normalize(
        request.preferences
    )

    (
        wanted_ingredients,
        avoided_ingredients,
        ingredient_spans
    ) = extract_features(
        preferences,
        ingredient_lookup,
        ingredient_pattern
    )

    (
        wanted_flavours,
        avoided_flavours,
        flavour_spans
    ) = extract_features(
        preferences,
        flavour_lookup,
        flavour_pattern
    )

    (
        wanted_styles,
        avoided_styles,
        style_spans
    ) = extract_features(
        preferences,
        style_lookup,
        style_pattern
    )

    (
        wanted_types,
        avoided_types,
        type_spans
    ) = extract_features(
        preferences,
        type_lookup,
        type_pattern
    )

    spice, strict_mild = preferred_spice(
        preferences
    )

    if spice:

        wanted_flavours -= {
            "spicy",
            "mild"
        }

    # Remove explicitly rejected terms
    # before comparing text similarity.

    lexical_query = list(preferences)

    for start, end in (
        ingredient_spans
        + flavour_spans
        + style_spans
        + type_spans
    ):

        lexical_query[start:end] = (
            " " * (end - start)
        )

    query_vector = vectorizer.transform([
        "".join(lexical_query)
    ])

    has_text = query_vector.nnz > 0

    text_scores = cosine_similarity(
        query_vector,
        dish_vectors
    )[0]

    rejected = set(
        request.dislikedIds
    )

    (
        positive_scores,
        closest_likes,
        has_likes
    ) = feedback_similarity(
        set(request.likedIds) - rejected
    )

    (
        negative_scores,
        _,
        has_dislikes
    ) = feedback_similarity(
        rejected
    )

    liked_indexes = [
        dish_index[item]

        for item in sorted(
            set(request.likedIds) - rejected
        )

        if item in dish_index
    ]

    # FOOD EXPLORATION MODES

    # Without liked dishes, ordinary taste
    # matching is used instead.

    mode_applied = (
        request.explorationMode
        if has_likes
        else "comfort"
    )

    discovery_mode = (
        mode_applied != "comfort"
    )

    seen = set(
        request.excludeIds
    )

    excluded = set(rejected)

    if (
        request.exploreOtherCountries
        or request.explorationMode != "comfort"
    ):

        excluded.update(
            request.likedIds
        )

    if not discovery_mode:

        excluded.update(seen)

    selected_country = (
        request.country.strip().casefold()
    )

    results = []

    for index, dish in enumerate(dishes):

        same_country = (
            dish["country"].casefold()
            == selected_country
        )

        # CROSS-COUNTRY DISCOVERY

        if request.exploreOtherCountries:

            if same_country:
                continue

        elif not same_country:
            continue

        # DIET FILTER

        if (
            dish["diet"].casefold()
            != request.diet.strip().casefold()
        ):
            continue

        if dish["id"] in excluded:
            continue

        # MAIN INGREDIENT FILTER

        main_ingredients = (
            wanted_ingredients
            & {
                "chicken",
                "paneer",
                "mushroom",
                "tofu",
                "mutton",
                "fish",
                "prawn",
                "egg",
                "beef",
                "pork",
                "lamb",
                "salmon",
                "tuna"
            }
        )

        if main_ingredients and not any(
            ingredient_has(dish, term)
            for term in main_ingredients
        ):
            continue

        if (
            strict_mild
            and dish["spiceLevel"] != "Mild"
        ):
            continue

        flavours = DISH_FLAVOURS[index]

        cooking_style = DISH_STYLES[index]

        # Respect exclusions according to
        # the catalogue, not as an allergen
        # or actual recipe guarantee.

        if any(
            ingredient_has(dish, term)
            for term in avoided_ingredients
        ):
            continue

        if flavours & avoided_flavours:
            continue

        if any(
            style_matches(
                cooking_style,
                style
            )
            for style in avoided_styles
        ):
            continue

        if any(
            dish_type_has(dish, term)
            for term in avoided_types
        ):
            continue

        components = []
        reasons = []

        # DISH TYPE MATCHING

        if wanted_types:

            matches = {
                term
                for term in wanted_types
                if dish_type_has(dish, term)
            }

            components.append((
                5.0,
                len(matches) / len(wanted_types)
            ))

            if matches:

                reasons.append(
                    "Matches requested dish type: "
                    + ", ".join(sorted(matches))
                )

            if wanted_types - matches:

                reasons.append(
                    "Alternative dish type: "
                    + dish["category"]
                )

        # INGREDIENT MATCHING

        if wanted_ingredients:

            matches = {
                term
                for term in wanted_ingredients
                if ingredient_has(dish, term)
            }

            components.append((
                4.0,
                len(matches)
                / len(wanted_ingredients)
            ))

            if matches:

                reasons.append(
                    "Contains "
                    + ", ".join(sorted(matches))
                )

            if wanted_ingredients - matches:

                reasons.append(
                    "Missing requested ingredient: "
                    + ", ".join(
                        sorted(
                            wanted_ingredients
                            - matches
                        )
                    )
                )

        # FLAVOUR MATCHING

        if wanted_flavours:

            matches = (
                wanted_flavours
                & flavours
            )

            components.append((
                3.0,
                len(matches) / len(wanted_flavours)
            ))

            if matches:

                reasons.append(
                    "Matches "
                    + ", ".join(sorted(matches))
                    + " flavours"
                )

            if wanted_flavours - matches:

                reasons.append(
                    "Different flavour profile: "
                    + ", ".join(
                        sorted(
                            wanted_flavours
                            - matches
                        )
                    )
                    + " not listed"
                )

        # SPICE LEVEL MATCHING

        if (
            spice
            and dish["spiceLevel"] in SPICE_LEVELS
        ):

            distance = abs(
                SPICE_LEVELS[spice]
                - SPICE_LEVELS[
                    dish["spiceLevel"]
                ]
            )

            components.append((
                2.0,
                max(
                    0.0,
                    1.0 - 0.5 * distance
                )
            ))

            if distance == 0:

                reasons.append(
                    f"Matches your {spice.lower()} spice preference"
                )

            else:

                reasons.append(
                    f"Different spice level: {dish['spiceLevel']}"
                )

        # COOKING STYLE MATCHING

        if wanted_styles:

            matches_style = any(
                style_matches(
                    cooking_style,
                    style
                )
                for style in wanted_styles
            )

            components.append((
                1.5,
                float(matches_style)
            ))

            if matches_style:

                reasons.append(
                    f"Matches your {dish['cookingStyle'].lower()} cooking preference"
                )

        # MACHINE LEARNING TEXT SIMILARITY

        if has_text:

            components.append((
                1.0,
                float(text_scores[index])
            ))

        # PERSONALIZED TASTE SCORE

        if components:

            preference_score = (
                sum(
                    w * v
                    for w, v in components
                )
                / sum(
                    w
                    for w, _ in components
                )
            )

            score = preference_score

            if has_likes:

                score = (
                    0.8 * preference_score

                    + 0.2 * float(
                        positive_scores[index]
                    )
                )

        elif has_likes:

            score = float(
                positive_scores[index]
            )

        else:

            score = 0.0

        # EXPLAIN PREVIOUS LIKES

        if (
            has_likes
            and positive_scores[index] >= 0.20
        ):

            reasons.append(
                f"Similar taste profile to {closest_likes[index]}, which you liked"
            )

        # REDUCE DISLIKED TASTE SIMILARITY

        if has_dislikes:

            score -= (
                0.15 * float(
                    negative_scores[index]
                )
            )

        if avoided_ingredients:

            reasons.append(
                "Requested exclusions not listed in catalogued ingredients"
            )

        if not reasons:

            reasons.append(
                f"From {dish['country']} and your selected diet"
            )

        # This score measures compatibility.
        # It is not a probability.

        score = max(
            0.0,
            min(1.0, score)
        )

        result = {
            "dish": dish,
            "score": round(score * 100),
            "reasons": reasons,
        }

        # ADD NOVELTY SCORE FOR DISCOVERY MODES

        if discovery_mode:

            novelty, explanation = (
                novelty_against_profile(
                    index,
                    liked_indexes
                )
            )

            result["noveltyScore"] = novelty

            result["reasons"].extend(
                explanation
            )

        results.append(result)

    # EXPLORATION MODE RANKING

    if discovery_mode and results:

        best_score = max(
            item["score"]
            for item in results
        )

        # Maintain a minimum connection
        # to the strongest taste match.

        results = [

            item

            for item in results

            if best_score > 0

            and item["score"] > 0

            and item["score"] >= (
                0.55 * best_score
            )

            and item["dish"]["id"] not in seen
        ]

        # Explore Something New:
        # 65% relative taste compatibility
        # 35% novelty
        #
        # Surprise Me:
        # 35% relative taste compatibility
        # 65% novelty

        compatibility_weight = (
            0.65
            if mode_applied == "explore"
            else 0.35
        )

        def exploration_rank(item):

            relative_match = (
                item["score"]
                / best_score
            )

            novelty = (
                item["noveltyScore"]
                / 100
            )

            return (
                compatibility_weight
                * relative_match

                + (1 - compatibility_weight)
                * novelty
            )

        results.sort(
            key=lambda item: (
                -exploration_rank(item),
                -item["score"],
                item["dish"]["id"]
            )
        )

    else:

        # COMFORT ZONE:
        # Highest taste compatibility first.

        results.sort(
            key=lambda item: (
                -item["score"],
                item["dish"]["id"]
            )
        )

    response = {
        "recommendations": results[:request.limit],

        "explorationMode": (
            request.explorationMode
        ),

        "modeApplied": mode_applied,
    }

    if request.explorationMode != mode_applied:

        response["modeMessage"] = (
            "Like at least one dish to unlock personalized novelty ranking. "
            "These results use ordinary taste matching for now."
        )

    return response