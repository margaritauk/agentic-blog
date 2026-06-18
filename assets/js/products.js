/* Global product catalog for the Pet Food Store.
 * Loaded via a classic <script src> tag (no ES modules), exposing
 * the catalog on the single shared namespace window.PetStore.
 *
 * Money is stored as integer cents and only formatted for display.
 */
(function () {
  "use strict";

  window.PetStore = window.PetStore || {};

  window.PetStore.products = [
    {
      id: "chicken-rice-adult-dog-dry",
      name: "Chicken & Rice Adult Dog Dry Food",
      species: "dog",
      category: "dry",
      price: 4299,
      currency: "USD",
      weight: "30 lb",
      description:
        "Wholesome dry kibble made with real deboned chicken and brown rice. Balanced nutrition for adult dogs of all breeds, supporting healthy muscles and steady energy.",
      emoji: "🐕",
      featured: true
    },
    {
      id: "salmon-sweet-potato-dog-dry",
      name: "Salmon & Sweet Potato Grain-Free Dog Food",
      species: "dog",
      category: "dry",
      price: 5499,
      currency: "USD",
      weight: "24 lb",
      description:
        "Grain-free recipe with wild-caught salmon and sweet potato. Rich in omega-3 fatty acids for a shiny coat and healthy skin.",
      emoji: "🐕",
      featured: true
    },
    {
      id: "puppy-lamb-dry",
      name: "Puppy Lamb Dry Food",
      species: "dog",
      category: "dry",
      price: 3899,
      currency: "USD",
      weight: "15 lb",
      description:
        "Specially formulated for growing puppies with tender lamb, DHA for brain development, and calcium for strong bones and teeth.",
      emoji: "🐶",
      featured: false
    },
    {
      id: "senior-turkey-dog-dry",
      name: "Senior Turkey Dry Dog Food",
      species: "dog",
      category: "dry",
      price: 4699,
      currency: "USD",
      weight: "20 lb",
      description:
        "Lower-calorie kibble crafted for senior dogs, with glucosamine and chondroitin to support aging joints and mobility.",
      emoji: "🐕",
      featured: false
    },
    {
      id: "beef-stew-dog-wet",
      name: "Hearty Beef Stew Wet Dog Food",
      species: "dog",
      category: "wet",
      price: 2499,
      currency: "USD",
      weight: "12 x 13 oz cans",
      description:
        "Slow-cooked beef stew with garden vegetables in savory gravy. A protein-rich meal or topper your dog will look forward to.",
      emoji: "🥩",
      featured: true
    },
    {
      id: "chicken-pate-dog-wet",
      name: "Chicken Pate Wet Dog Food",
      species: "dog",
      category: "wet",
      price: 2199,
      currency: "USD",
      weight: "12 x 13 oz cans",
      description:
        "Smooth chicken pate that is easy to chew and gentle on digestion. Great for picky eaters and dogs of every age.",
      emoji: "🍗",
      featured: false
    },
    {
      id: "turkey-pumpkin-dog-wet",
      name: "Turkey & Pumpkin Wet Dog Food",
      species: "dog",
      category: "wet",
      price: 2699,
      currency: "USD",
      weight: "12 x 13 oz cans",
      description:
        "Lean turkey blended with fiber-rich pumpkin to support healthy digestion. Limited-ingredient recipe for sensitive stomachs.",
      emoji: "🦃",
      featured: false
    },
    {
      id: "peanut-butter-dog-treats",
      name: "Peanut Butter Crunch Dog Treats",
      species: "dog",
      category: "treats",
      price: 1299,
      currency: "USD",
      weight: "16 oz bag",
      description:
        "Crunchy oven-baked biscuits with real peanut butter. The perfect reward for training sessions and good behavior.",
      emoji: "🥖",
      featured: true
    },
    {
      id: "bacon-dog-jerky-treats",
      name: "Smoked Bacon Jerky Dog Treats",
      species: "dog",
      category: "treats",
      price: 1599,
      currency: "USD",
      weight: "10 oz bag",
      description:
        "Tender, slow-smoked bacon jerky strips made from a single source of real meat. Grain-free and irresistibly tasty.",
      emoji: "🥓",
      featured: false
    },
    {
      id: "salmon-cat-dry",
      name: "Salmon Indoor Cat Dry Food",
      species: "cat",
      category: "dry",
      price: 3299,
      currency: "USD",
      weight: "15 lb",
      description:
        "Crunchy kibble with real salmon, formulated for indoor cats with added fiber to help control hairballs and maintain healthy weight.",
      emoji: "🐱",
      featured: true
    },
    {
      id: "chicken-cat-dry",
      name: "Chicken Recipe Adult Cat Dry Food",
      species: "cat",
      category: "dry",
      price: 2999,
      currency: "USD",
      weight: "16 lb",
      description:
        "Complete and balanced nutrition with farm-raised chicken as the first ingredient. Supports lean muscle and a healthy coat.",
      emoji: "🐈",
      featured: false
    },
    {
      id: "kitten-chicken-dry",
      name: "Kitten Chicken Dry Food",
      species: "cat",
      category: "dry",
      price: 2799,
      currency: "USD",
      weight: "7 lb",
      description:
        "Nutrient-dense small-bite kibble for kittens, with DHA for brain and vision development during the critical growth stage.",
      emoji: "🐱",
      featured: false
    },
    {
      id: "tuna-pate-cat-wet",
      name: "Tuna Pate Wet Cat Food",
      species: "cat",
      category: "wet",
      price: 1899,
      currency: "USD",
      weight: "24 x 3 oz cans",
      description:
        "Silky tuna pate packed with moisture and protein to keep cats hydrated and satisfied. A grain-free everyday favorite.",
      emoji: "🐟",
      featured: true
    },
    {
      id: "chicken-gravy-cat-wet",
      name: "Chicken in Gravy Wet Cat Food",
      species: "cat",
      category: "wet",
      price: 2099,
      currency: "USD",
      weight: "24 x 3 oz cans",
      description:
        "Tender shreds of chicken in a rich, savory gravy. High moisture content supports urinary and kidney health.",
      emoji: "🍛",
      featured: false
    },
    {
      id: "seafood-medley-cat-wet",
      name: "Seafood Medley Wet Cat Food",
      species: "cat",
      category: "wet",
      price: 2299,
      currency: "USD",
      weight: "24 x 3 oz cans",
      description:
        "A flaky variety of salmon, tuna, and whitefish in light broth. Grain-free and crafted to please even the fussiest feline.",
      emoji: "🦐",
      featured: false
    },
    {
      id: "salmon-cat-treats",
      name: "Salmon Crunchy Cat Treats",
      species: "cat",
      category: "treats",
      price: 999,
      currency: "USD",
      weight: "6 oz bag",
      description:
        "Crunchy outside, soft savory center treats bursting with real salmon flavor. Under two calories each for guilt-free snacking.",
      emoji: "🐟",
      featured: false
    },
    {
      id: "catnip-cat-treats",
      name: "Catnip Soft Cat Treats",
      species: "cat",
      category: "treats",
      price: 899,
      currency: "USD",
      weight: "5 oz bag",
      description:
        "Soft, chewy treats infused with premium catnip. A fun, aromatic reward that cats go wild for during playtime.",
      emoji: "🌿",
      featured: true
    }
  ];

  /**
   * Look up a single product by its id.
   * @param {string} id
   * @returns {object|undefined}
   */
  window.PetStore.getProductById = function (id) {
    if (!id) {
      return undefined;
    }
    return window.PetStore.products.filter(function (p) {
      return p.id === id;
    })[0];
  };
})();
