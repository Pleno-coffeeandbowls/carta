/**
 * PLENO · Travertino editorial
 * Mobile-first QR menu: calm editorial hierarchy, tactile category rail, real product photography,
 * high-contrast readable pricing, and no decorative UI that competes with food or selection.
 */
import { useEffect, useState } from "react";
import { ArrowUp, ExternalLink, Star, X } from "lucide-react";

type MenuItem = {
  name: string;
  price: string;
  description?: string;
};

type MenuGroup = {
  eyebrow?: string;
  title: string;
  intro?: string;
  items: MenuItem[];
  note?: string;
};

type Language = "es" | "en";

const asset = (filename: string) => `${import.meta.env.BASE_URL}assets/${filename}`;
const WELCOME_STORAGE_KEY = "pleno:club-welcome-v1";
const CLUB_PLENO_URL = "https://take.cards/s5msH";

const assets = {
  logo: asset("logo-olive.png"),
  salmonBowl: asset("bowl-salmon.jpeg"),
  coldBowl: asset("bowl-frio-pollo-tacos.webp"),
  beefBowl: asset("bowl-ternera-correcto.webp"),
  bagel: asset("bagel.jpeg"),
  panino: asset("panino.jpeg"),
  eggToast: asset("tosta-huevos.jpeg"),
  brunchToast: asset("brunch-tosta.jpeg"),
  brunchBagel: asset("brunch-bagel.jpeg"),
  brunchPanino: asset("brunch-panino.jpeg"),
  acai: asset("acai.jpeg"),
  juices: asset("juices.jpeg"),
  smoothies: asset("smoothies.jpeg"),
  coffee: asset("coffee.jpeg"),
  matcha: asset("matcha.webp"),
};

const navItems = [
  { id: "menu-del-dia", label: "Menú del día", labelEn: "Menu of the Day" },
  { id: "bagels-paninos", label: "Bagels & Paninos", labelEn: "Bagels & Paninis" },
  { id: "tostas", label: "Tostas y croissants", labelEn: "Toasts & Croissants" },
  { id: "brunch", label: "Brunch" },
  { id: "bowls-frios", label: "Bowls fríos", labelEn: "Cold Bowls" },
  { id: "bowls-calientes", label: "Bowls calientes", labelEn: "Warm Bowls" },
  { id: "acai-protein", label: "Açaí o protein bowl", labelEn: "Açaí or Protein Bowl" },
  { id: "dulces", label: "Dulces", labelEn: "Sweets" },
  { id: "bebidas", label: "Bebidas", labelEn: "Drinks" },
];

const menuOfTheDay: MenuGroup = {
  eyebrow: "De lunes a viernes · 13:00–16:30",
  title: "Menú del día",
  items: [
    { name: "Incluye", price: "15,90 €", description: "Crema de verduras, ensalada de autor o personalizada (2 bases, 1 proteína y 2 o 3 ingredientes) y agua o café." },
  ],
};

const englishTranslations: Record<string, string> = {
  "Menú del día": "Menu of the Day",
  "De lunes a viernes · 13:00–16:30": "Monday to Friday · 1:00–4:30 PM",
  "Incluye": "Includes",
  "Crema de verduras, ensalada de autor o personalizada (2 bases, 1 proteína y 2 o 3 ingredientes) y agua o café.": "Vegetable cream soup, a signature or build-your-own salad (2 bases, 1 protein and 2 or 3 ingredients), and water or coffee.",
  "Bagels & Paninos": "Bagels & Paninis",
  "Shakes de proteína": "Protein Shakes",
  "Cervezas": "Beers",
  "Vinos por copa": "Wines by the Glass",
  "Platos calientes": "Warm bowls",
  "Ensaladas frescas": "Fresh salads",
  "Crea tu propia ensalada": "Build your own salad",
  "Crea tu bagel o panino": "Build your bagel or panini",
  "Tostas · Pan de masa madre": "Toasts · Sourdough bread",
  "Tostas y croissants": "Toasts & Croissants",
  "Tosta de Aguacate & Huevo Poché": "Avocado & Poached Egg Toast",
  "Brunch con tosta": "Toast Brunch",
  "Brunch con bagel": "Bagel Brunch",
  "Brunch con panino": "Panini Brunch",
  "BOWL AVOCADO": "AVOCADO BOWL",
  "Café PLENO": "PLENO Coffee",
  "Bowls fríos": "Cold Bowls",
  "Bowls calientes": "Warm Bowls",
  "Dulces": "Sweets",
  "Zumos naturales": "Fresh Juices",
  "Vaso de 600 ml.": "600 ml glass.",
  "Bebidas": "Drinks",
  "Salmón": "Salmon",
  "Pollo miel mostaza": "Honey Mustard Chicken",
  "Pavo & Aguacate": "Turkey & Avocado",
  "Pollo pesto": "Pesto Chicken",
  "Atún Spicy": "Spicy Tuna",
  "Aguacate & Huevo Poché": "Avocado & Poached Egg",
  "Salmón y queso crema": "Salmon & Cream Cheese",
  "Jamón Serrano & Tomate": "Serrano Ham & Tomato",
  "Tomate y aceite de oliva virgen extra": "Tomato & Extra Virgin Olive Oil",
  "Croissant solo": "Plain Croissant",
  "Croissant de jamón York y queso": "Ham & Cheese Croissant",
  "Croissant de serrano y tomate": "Serrano Ham & Tomato Croissant",
  "Croissant de atún vegetal": "Plant-Based Tuna Croissant",
  "Croissant de crema de cacao": "Cocoa Cream Croissant",
  "Croissant de mantequilla y mermelada": "Butter & Jam Croissant",
  "Opción 1": "Option 1",
  "Opción 2": "Option 2",
  "Café solo · Espresso": "Espresso",
  "Café con leche": "Coffee with Milk",
  "Café con leche XL": "Coffee with Milk XL",
  "Café bombón": "Café Bombón (Espresso with Condensed Milk)",
  "Flat White sin lactosa, soja o avena": "Flat White with Lactose-Free, Soy or Oat Milk",
  "Café con leche sin lactosa, soja o avena": "Coffee with Lactose-Free, Soy or Oat Milk",
  "Café con leche sin lactosa, soja o avena XL": "Coffee with Lactose-Free, Soy or Oat Milk XL",
  "Té e infusiones": "Tea & Herbal Teas",
  "Matcha Latte Caliente": "Hot Matcha Latte",
  "Matcha Latte Frío": "Iced Matcha Latte",
  "Ube Latte Caliente": "Hot Ube Latte",
  "Ube Latte Frío": "Iced Ube Latte",
  "Matcha Chai Latte Caliente": "Hot Matcha Chai Latte",
  "Matcha Chai Latte Frío": "Iced Matcha Chai Latte",
  "Vainilla Chai Latte Caliente": "Hot Vanilla Chai Latte",
  "Vainilla Chai Latte Frío": "Iced Vanilla Chai Latte",
  "Spiced Chai Latte Caliente": "Hot Spiced Chai Latte",
  "Spiced Chai Latte Frío": "Iced Spiced Chai Latte",
  "Porción de bizcocho": "Slice of Sponge Cake",
  "Rol de canela": "Cinnamon Roll",
  "Mini napolitana": "Mini Pain au Chocolat",
  "Purify · Naranja + Zanahoria": "Purify · Orange + Carrot",
  "Chillout · Naranja + Fresa + Plátano": "Chillout · Orange + Strawberry + Banana",
  "Healthy · Naranja + Zanahoria + Remolacha": "Healthy · Orange + Carrot + Beetroot",
  "Digestive · Naranja + Piña + Plátano": "Digestive · Orange + Pineapple + Banana",
  "Detox · Naranja + Manzana + Espinaca + Pepino + Jengibre + Apio": "Detox · Orange + Apple + Spinach + Cucumber + Ginger + Celery",
  "Refrescos": "Soft Drinks",
  "Tónica": "Tonic Water",
  "Aguas": "Water",
  "Agua": "Still Water",
  "Agua con gas": "Sparkling Water",
  "Kombucha Ginger and Lemon": "Ginger & Lemon Kombucha",
  "Kombucha Wild Berries": "Wild Berries Kombucha",
  "Kombucha Lime and Mint": "Lime & Mint Kombucha",
  "Estrella Galicia · caña": "Estrella Galicia · small draught",
  "Estrella Galicia · doble": "Estrella Galicia · large draught",
  "Estrella Galicia sin gluten": "Estrella Galicia Gluten-Free",
  "Estrella Galicia 0,0": "Estrella Galicia 0.0 (Alcohol-Free)",
  "Cerveza 1906": "1906 Beer",
  "Elige tu base: Avena · Almendra · Coco · Hi-protein. Extras: Proteína extra (+1,50 €), crema de cacahuete (+1,00 €) o toppings (+1,00 €).": "Choose your base: Oat · Almond · Coconut · Hi-protein. Extras: extra protein (+€1.50), peanut butter (+€1.00) or toppings (+€1.00).",
  "Plátano, espinaca, proteína de vainilla, mantequilla de maní, avena, canela y vainilla. 25–30 g de proteína.": "Banana, spinach, vanilla protein, peanut butter, oats, cinnamon and vanilla. 25–30 g protein.",
  "Cacao, proteína de chocolate, dátil, chía, canela y vainilla. 24–28 g de proteína.": "Cocoa, chocolate protein, date, chia, cinnamon and vanilla. 24–28 g protein.",
  "Frutos rojos, proteína de vainilla, creatina, semillas, canela y vainilla. 23–27 g de proteína.": "Berries, vanilla protein, creatine, seeds, cinnamon and vanilla. 23–27 g protein.",
  "Espresso, proteína de chocolate, yogur griego, plátano, chía, canela y vainilla. 30–35 g de proteína.": "Espresso, chocolate protein, Greek yogurt, banana, chia, cinnamon and vanilla. 30–35 g protein.",
  "Proteína de chocolate, creatina, plátano, avena y nuez. 25–30 g de proteína.": "Chocolate protein, creatine, banana, oats and walnut. 25–30 g protein.",
  "Salmón ahumado, queso crema, cebolla encurtida y rúcula.": "Smoked salmon, cream cheese, pickled onion and rocket.",
  "Pollo al grill, tomate natural, queso edam y miel mostaza.": "Grilled chicken, fresh tomato, Edam cheese and honey mustard.",
  "Pavo, aguacate, tomate y aceite de oliva virgen extra.": "Turkey, avocado, tomato and extra virgin olive oil.",
  "Pollo al grill, tomate, noodles de calabacín y pesto casero.": "Grilled chicken, tomato, courgette noodles and homemade pesto.",
  "Pulled pork, coleslaw y bastones de boniato al horno.": "Pulled pork, coleslaw and oven-baked sweet potato fries.",
  "Atún spicy, aderezo de chipotle, tomate y mix de lechugas y aguacate.": "Spicy tuna, chipotle dressing, tomato, mixed leaves and avocado.",
  "Añade extras: huevo poché o duro (+2,40 €), aguacate (+3,20 €), jamón de pavo (+2,90 €), salmón (+3,90 €) y queso crema (+1,90 €).": "Add extras: poached or hard-boiled egg (+€2.40), avocado (+€3.20), turkey ham (+€2.90), salmon (+€3.90) and cream cheese (+€1.90).",
  "Panino Brunch": "Panini Brunch",
  "Panino de pavo y aguacate, pollo miel mostaza o pollo pesto. Incluye: zumo de naranja o zumo mix del día; café o infusión; bizcocho casero o napolitana de chocolate; yogur natural con granola y miel.": "Turkey & avocado, honey mustard chicken or pesto chicken panini. Includes: orange juice or mixed juice of the day; coffee or herbal tea; homemade cake or pain au chocolat; plain yogurt with granola and honey.",
  "Bagel de pavo y aguacate, pollo miel mostaza o pollo pesto. Incluye: zumo de naranja o zumo mix del día; café o infusión; bizcocho casero o napolitana de chocolate; yogur natural con granola y miel.": "Turkey & avocado, honey mustard chicken or pesto chicken bagel. Includes: orange juice or mixed juice of the day; coffee or herbal tea; homemade cake or pain au chocolat; plain yogurt with granola and honey.",
  "Tosta Brunch": "Toast Brunch",
  "Queso crema y tomate.": "Cream cheese and tomato.",
  "Queso crema, alcaparras y doble ración de salmón.": "Cream cheese, capers and a double portion of salmon.",
  "Tosta de aguacate con dos huevos poché o tosta de tomate y jamón serrano. Incluye: café o infusión; zumo de naranja o zumo mix del día; bizcocho casero o napolitana de chocolate; yogur natural con granola y miel.": "Avocado toast with two poached eggs or tomato & Serrano ham toast. Includes: coffee or herbal tea; orange juice or mixed juice of the day; homemade cake or pain au chocolat; plain yogurt with granola and honey.",
  "Salmón o Atún Spicy: +2,00 € en Bagel Brunch y Panino Brunch. Tosta de salmón y queso crema: +3,50 € en Tosta Brunch. El Pulled Pork no entra en los brunch.": "Salmon or Spicy Tuna: +€2.00 in the Bagel Brunch and Panini Brunch. Salmon & cream cheese toast: +€3.50 in the Toast Brunch. Pulled Pork is not available in the brunches.",
  "Pollo cúrcuma, aguacate, tomates cherry, col lombarda, cebolla morada, nachos, espinaca y pesto de cilantro.": "Turmeric chicken, avocado, cherry tomatoes, red cabbage, red onion, nachos, spinach and coriander pesto.",
  "Lentejas, garbanzos, boniato y brócoli al horno, aguacate, col lombarda, almendras tostadas, remolacha, espinacas, kale y salsa cítrica.": "Lentils, chickpeas, oven-baked sweet potato and broccoli, avocado, red cabbage, toasted almonds, beetroot, spinach, kale and citrus sauce.",
  "Pollo a la naranja, noodles de calabacín, semillas de calabaza, tomates cherry, cilantro, queso feta, crotones, rúcula, mix de lechuga, aceite de albahaca y salsa de yogurt.": "Orange chicken, courgette noodles, pumpkin seeds, cherry tomatoes, coriander, feta cheese, croutons, rocket, mixed leaves, basil oil and yogurt sauce.",
  "Pollo cúrcuma, calabaza al horno, quinoa, espinaca, kale rostizado, zanahoria, col lombarda, almendras y salsa de miel mostaza.": "Turmeric chicken, oven-baked squash, quinoa, spinach, roasted kale, carrot, red cabbage, almonds and honey mustard sauce.",
  "Tofu asado, mix de portobello, remolacha, pepino, pipas de calabaza, arroz blanco, kale y vinagreta de soja con jengibre.": "Roasted tofu, mixed portobello mushrooms, beetroot, cucumber, pumpkin seeds, white rice, kale and soy-ginger vinaigrette.",
  "Pollo a la naranja, noodles de calabacín, zanahoria, col lombarda, pepino, arroz blanco, cebolla frita, cilantro, almendras y salsa de soja con naranja.": "Orange chicken, courgette noodles, carrot, red cabbage, cucumber, white rice, fried onion, coriander, almonds and orange soy sauce.",
  "Elige 2 bases, 1 proteína y 2 ingredientes.": "Choose 2 bases, 1 protein and 2 ingredients.",
  "Elige 2 bases, 1 proteína y 3 ingredientes.": "Choose 2 bases, 1 protein and 3 ingredients.",
  "SÚPER WRAP: convierte toda tu ensalada en un Súper Wrap, envuelta en una tortilla y con un toque al grill, por +2,00 €. Extras: aguacate (+3,20 €), huevo poché o duro (+2,40 €), extra de proteína (+3,90 €) y extra de ingrediente (+3,00 €).": "SUPER WRAP: turn your whole salad into a Super Wrap, rolled in a tortilla and finished on the grill, for +€2.00. Extras: avocado (+€3.20), poached or hard-boiled egg (+€2.40), extra protein (+€3.90) and extra ingredient (+€3.00).",
  "Tofu marinado, arroz blanco, boniato al horno, pico de gallo, rúcula, aguacate y salsa de soja con naranja.": "Marinated tofu, white rice, oven-baked sweet potato, pico de gallo, rocket, avocado and orange soy sauce.",
  "Lomo de salmón al grill, arroz blanco, boniato al horno, pico de gallo, aguacate, rúcula y salsa cítrica.": "Grilled salmon fillet, white rice, oven-baked sweet potato, pico de gallo, avocado, rocket and citrus sauce.",
  "Pulled pork, arroz blanco, frijoles negros, plátano maduro, pico de gallo, aguacate, tortilla crujiente y salsa BBQ.": "Pulled pork, white rice, black beans, ripe plantain, pico de gallo, avocado, crispy tortilla and BBQ sauce.",
  "Pechuga de pollo marinada con naranja, quinoa, boniato al horno, pico de gallo, aguacate y salsa pesto de cilantro.": "Orange-marinated chicken breast, quinoa, oven-baked sweet potato, pico de gallo, avocado and coriander pesto sauce.",
  "Entrecot al grill, arroz blanco, brócoli, boniato, champiñones salteados, pico de gallo, aguacate y salsa de paris.": "Grilled entrecôte, white rice, broccoli, sweet potato, sautéed mushrooms, pico de gallo, avocado and Paris sauce.",
  "Añade extra de proteína: tofu (+5,50 €), pollo (+5,90 €), pulled pork (+6,40 €), carne de res (+8,00 €) o salmón (+8,00 €).": "Add extra protein: tofu (+€5.50), chicken (+€5.90), pulled pork (+€6.40), beef (+€8.00) or salmon (+€8.00).",
  "Base de açaí, chía, granola, arándanos, plátano, fresa y miel.": "Açaí base, chia seeds, granola, blueberries, banana, strawberry and honey.",
  "Base de yogur griego, chía, granola, arándanos, plátano, fresa y miel.": "Greek yogurt base, chia seeds, granola, blueberries, banana, strawberry and honey.",
  "Añade un extra: proteína, creatina, colágeno o crema de cacahuete.": "Add an extra: protein, creatine, collagen or peanut butter.",
  "Con leche, hielo y sirope.": "With milk, ice and syrup.",
  "Hierbas filipinas con notas a vainilla y frutos secos. Cero cafeína.": "Filipino herbs with vanilla and nutty notes. Caffeine-free.",
};

const interfaceText = {
  es: {
    htmlLang: "es", headerLabel: "Cabecera de carta PLENO", brandLabel: "PLENO, volver al inicio", heroTitle: "Estado en el que descubres que cuidarte también puede disfrutarse.", heroText: "Ocurre cuando la buena comida, el tiempo bien invertido y las personas correctas se encuentran en el mismo lugar.", indexTitle: "Carta", navLabel: "Categorías de la carta", languageLabel: "Seleccionar idioma", carouselPhotos: "Fotos de", carouselView: "Ver", communityLabel: "Comunidad PLENO", reviewEyebrow: "PINALE Brunch & Market Bowls", reviewTitle: "Queremos saber tu opinión.", reviewText: "Publica una reseña en nuestro perfil.", reviewCta: "Dejar reseña", clubEyebrow: "Healthy Social Club", clubText: "Crea tu tarjeta de fidelización y empieza con 10 puntos de bienvenida.", clubCta: "Crear mi tarjeta", topLabel: "Volver al inicio de la carta", closeWelcome: "Cerrar aviso de bienvenida", welcomeTitle: "10 puntos de bienvenida", welcomeText: "Crea tu tarjeta de fidelización de Club Pleno y empieza con 10 puntos.", welcomeCta: "Crear mi tarjeta", welcomeDismiss: "Ahora no",
  },
  en: {
    htmlLang: "en", headerLabel: "PLENO menu header", brandLabel: "PLENO, back to top", heroTitle: "A state where looking after yourself can also be enjoyed.", heroText: "It happens when good food, time well spent and the right people come together in the same place.", indexTitle: "Menu", navLabel: "Menu categories", languageLabel: "Choose language", carouselPhotos: "Photos of", carouselView: "View", communityLabel: "PLENO community", reviewEyebrow: "PINALE Brunch & Market Bowls", reviewTitle: "We would love to hear from you.", reviewText: "Leave us a review on our profile.", reviewCta: "Leave a review", clubEyebrow: "Healthy Social Club", clubText: "Create your loyalty card and start with 10 welcome points.", clubCta: "Create my card", topLabel: "Back to the top of the menu", closeWelcome: "Close welcome notice", welcomeTitle: "10 welcome points", welcomeText: "Create your Club Pleno loyalty card and start with 10 points.", welcomeCta: "Create my card", welcomeDismiss: "Not now",
  },
} as const;

const marketBowls: MenuGroup = {
  eyebrow: "Platos calientes",
  title: "Market Bowls",
  items: [
    {
      name: "Vegan Bowl",
      price: "15,90 €",
      description:
        "Tofu marinado, arroz blanco, boniato al horno, pico de gallo, rúcula, aguacate y salsa de soja con naranja.",
    },
    {
      name: "Salmon Bowl",
      price: "18,40 €",
      description:
        "Lomo de salmón al grill, arroz blanco, boniato al horno, pico de gallo, aguacate, rúcula y salsa cítrica.",
    },
    {
      name: "Pulled Pork Bowl",
      price: "17,40 €",
      description:
        "Pulled pork, arroz blanco, frijoles negros, plátano maduro, pico de gallo, aguacate, tortilla crujiente y salsa BBQ.",
    },
    {
      name: "Power Bowl",
      price: "16,90 €",
      description:
        "Pechuga de pollo marinada con naranja, quinoa, boniato al horno, pico de gallo, aguacate y salsa pesto de cilantro.",
    },
    {
      name: "Steak Bowl",
      price: "17,90 €",
      description: "Entrecot al grill, arroz blanco, brócoli, boniato, champiñones salteados, pico de gallo, aguacate y salsa de paris.",
    },
  ],
  note: "Añade extra de proteína: tofu (+5,50 €), pollo (+5,90 €), pulled pork (+6,40 €), carne de res (+8,00 €) o salmón (+8,00 €).",
};

const saladBowls: MenuGroup = {
  eyebrow: "Ensaladas frescas",
  title: "Salad Bowls",
  items: [
    {
      name: "Avocado",
      price: "15,90 €",
      description:
        "Pollo cúrcuma, aguacate, tomates cherry, col lombarda, cebolla morada, nachos, espinaca y pesto de cilantro.",
    },
    {
      name: "Veggie",
      price: "14,20 €",
      description:
        "Lentejas, garbanzos, boniato y brócoli al horno, aguacate, col lombarda, almendras tostadas, remolacha, espinacas, kale y salsa cítrica.",
    },
    {
      name: "Señor Zucchini",
      price: "14,90 €",
      description:
        "Pollo a la naranja, noodles de calabacín, semillas de calabaza, tomates cherry, cilantro, queso feta, crotones, rúcula, mix de lechuga, aceite de albahaca y salsa de yogurt.",
    },
    {
      name: "Señorita Pumpkin",
      price: "15,40 €",
      description:
        "Pollo cúrcuma, calabaza al horno, quinoa, espinaca, kale rostizado, zanahoria, col lombarda, almendras y salsa de miel mostaza.",
    },
    {
      name: "Tofunghi",
      price: "14,90 €",
      description:
        "Tofu asado, mix de portobello, remolacha, pepino, pipas de calabaza, arroz blanco, kale y vinagreta de soja con jengibre.",
    },
    {
      name: "Crusty",
      price: "14,40 €",
      description:
        "Pollo a la naranja, noodles de calabacín, zanahoria, col lombarda, pepino, arroz blanco, cebolla frita, cilantro, almendras y salsa de soja con naranja.",
    },
  ],
};

const customSalad: MenuGroup = {
  title: "Crea tu propia ensalada",
  items: [
    { name: "Opción 1", price: "13,60 €", description: "Elige 2 bases, 1 proteína y 2 ingredientes." },
    { name: "Opción 2", price: "14,20 €", description: "Elige 2 bases, 1 proteína y 3 ingredientes." },
  ],
  note:
    "SÚPER WRAP: convierte toda tu ensalada en un Súper Wrap, envuelta en una tortilla y con un toque al grill, por +2,00 €. Extras: aguacate (+3,20 €), huevo poché o duro (+2,40 €), extra de proteína (+3,90 €) y extra de ingrediente (+3,00 €).",
};

const bagels: MenuGroup = {
  eyebrow: "Crea tu bagel o panino",
  title: "Bagels & Paninos",
  items: [
    { name: "Salmón", price: "11,50 €", description: "Salmón ahumado, queso crema, cebolla encurtida y rúcula." },
    { name: "Pollo miel mostaza", price: "9,90 €", description: "Pollo al grill, tomate natural, queso edam y miel mostaza." },
    { name: "Pavo & Aguacate", price: "10,40 €", description: "Pavo, aguacate, tomate y aceite de oliva virgen extra." },
    { name: "Pollo pesto", price: "9,90 €", description: "Pollo al grill, tomate, noodles de calabacín y pesto casero." },
    { name: "Pulled Pork", price: "11,50 €", description: "Pulled pork, coleslaw y bastones de boniato al horno." },
    { name: "Atún Spicy", price: "11,50 €", description: "Atún spicy, aderezo de chipotle, tomate y mix de lechugas y aguacate." },
  ],
  note:
    "Añade extras: huevo poché o duro (+2,40 €), aguacate (+3,20 €), jamón de pavo (+2,90 €), salmón (+3,90 €) y queso crema (+1,90 €).",
};

const newYorkBagels: MenuGroup = {
  title: "New York Bagels",
  items: [
    { name: "New York Cream Tomato", price: "8,60 €", description: "Queso crema y tomate." },
    { name: "Salmon Cream Cheese", price: "14,40 €", description: "Queso crema, alcaparras y doble ración de salmón." },
  ],
};

const tostas: MenuGroup = {
  title: "Tostas · Pan de masa madre",
  items: [
    { name: "Aguacate & Huevo Poché", price: "9,50 €" },
    { name: "Salmón y queso crema", price: "9,90 €" },
    { name: "Jamón Serrano & Tomate", price: "9,30 €" },
    { name: "Pavo & Aguacate", price: "9,40 €" },
    { name: "Tomate y aceite de oliva virgen extra", price: "6,90 €" },
  ],
};

const brunch: MenuGroup = {
  title: "Brunch",
  items: [
    {
      name: "Bagel Brunch",
      price: "23,00 €",
      description:
        "Bagel de pavo y aguacate, pollo miel mostaza o pollo pesto. Incluye: zumo de naranja o zumo mix del día; café o infusión; bizcocho casero o napolitana de chocolate; yogur natural con granola y miel.",
    },
    {
      name: "Tosta Brunch",
      price: "22,00 €",
      description:
        "Tosta de aguacate con dos huevos poché o tosta de tomate y jamón serrano. Incluye: café o infusión; zumo de naranja o zumo mix del día; bizcocho casero o napolitana de chocolate; yogur natural con granola y miel.",
    },
    {
      name: "Panino Brunch",
      price: "23,00 €",
      description:
        "Panino de pavo y aguacate, pollo miel mostaza o pollo pesto. Incluye: zumo de naranja o zumo mix del día; café o infusión; bizcocho casero o napolitana de chocolate; yogur natural con granola y miel.",
    },
  ],
  note:
    "Salmón o Atún Spicy: +2,00 € en Bagel Brunch y Panino Brunch. Tosta de salmón y queso crema: +3,50 € en Tosta Brunch. El Pulled Pork no entra en los brunch.",
};

const acai: MenuGroup = {
  title: "Açaí & Fitbowl",
  items: [
    { name: "Açaí Bowl", price: "11,40 €", description: "Base de açaí, chía, granola, arándanos, plátano, fresa y miel." },
    { name: "Fitbowl", price: "10,40 €", description: "Base de yogur griego, chía, granola, arándanos, plátano, fresa y miel." },
  ],
};

const croissants: MenuGroup = {
  title: "Croissants",
  items: [
    { name: "Croissant solo", price: "3,50 €" },
    { name: "Croissant de jamón York y queso", price: "6,50 €" },
    { name: "Croissant de serrano y tomate", price: "6,50 €" },
    { name: "Croissant de atún vegetal", price: "5,90 €" },
    { name: "Croissant de crema de cacao", price: "4,50 €" },
    { name: "Croissant de mantequilla y mermelada", price: "4,80 €" },
  ],
};

const sweet: MenuGroup = {
  title: "Dulces",
  items: [
    { name: "Porción de bizcocho", price: "4,50 €" },
    { name: "Rol de canela", price: "4,20 €" },
    { name: "Mini napolitana", price: "2,30 €" },
    { name: "Cookie", price: "4,20 €" },
  ],
};

const juices: MenuGroup = {
  title: "Zumos naturales",
  intro: "Vaso de 600 ml.",
  items: [
    { name: "Purify · Naranja + Zanahoria", price: "9,40 €" },
    { name: "Chillout · Naranja + Fresa + Plátano", price: "9,40 €" },
    { name: "Healthy · Naranja + Zanahoria + Remolacha", price: "9,40 €" },
    { name: "Digestive · Naranja + Piña + Plátano", price: "9,40 €" },
    { name: "Detox · Naranja + Manzana + Espinaca + Pepino + Jengibre + Apio", price: "9,40 €" },
  ],
};

const smoothies: MenuGroup = {
  title: "Shakes de proteína",
  items: [
    { name: "Glow Bomb", price: "10,40 €", description: "Plátano, espinaca, proteína de vainilla, mantequilla de maní, avena, canela y vainilla. 25–30 g de proteína." },
    { name: "Crack Shake", price: "10,40 €", description: "Cacao, proteína de chocolate, dátil, chía, canela y vainilla. 24–28 g de proteína." },
    { name: "Pink Velvet", price: "10,40 €", description: "Frutos rojos, proteína de vainilla, creatina, semillas, canela y vainilla. 23–27 g de proteína." },
    { name: "Brain Fuel", price: "10,40 €", description: "Espresso, proteína de chocolate, yogur griego, plátano, chía, canela y vainilla. 30–35 g de proteína." },
    { name: "Rebuild Shake", price: "10,40 €", description: "Proteína de chocolate, creatina, plátano, avena y nuez. 25–30 g de proteína." },
  ],
  note: "Elige tu base: Avena · Almendra · Coco · Hi-protein. Extras: Proteína extra (+1,50 €), crema de cacahuete (+1,00 €) o toppings (+1,00 €).",
};

const coffee: MenuGroup = {
  title: "Bebidas",
  items: [
    { name: "Café solo · Espresso", price: "2,10 €" },
    { name: "Cortado", price: "2,10 €" },
    { name: "Americano", price: "2,40 €" },
    { name: "Café con leche", price: "2,80 €" },
    { name: "Café con leche XL", price: "3,40 €" },
    { name: "Café con leche sin lactosa, soja o avena", price: "3,00 €" },
    { name: "Café con leche sin lactosa, soja o avena XL", price: "3,60 €" },
    { name: "Cappuccino", price: "3,10 €" },
    { name: "Flat White", price: "3,40 €" },
    { name: "Flat White sin lactosa, soja o avena", price: "3,60 €" },
    { name: "Café bombón", price: "3,50 €" },
    { name: "Frappé", price: "4,10 €", description: "Con leche, hielo y sirope." },
    { name: "Carajillo", price: "4,80 €" },
    { name: "ColaCao", price: "3,40 €" },
    { name: "Té e infusiones", price: "3,00 €" },
    { name: "Matcha Latte Caliente", price: "4,00 €" },
    { name: "Matcha Latte Frío", price: "4,10 €" },
    { name: "Ube Latte Caliente", price: "4,00 €", description: "Hierbas filipinas con notas a vainilla y frutos secos. Cero cafeína." },
    { name: "Ube Latte Frío", price: "4,10 €", description: "Hierbas filipinas con notas a vainilla y frutos secos. Cero cafeína." },
    { name: "Matcha Chai Latte Caliente", price: "4,00 €" },
    { name: "Matcha Chai Latte Frío", price: "4,10 €" },
    { name: "Vainilla Chai Latte Caliente", price: "4,00 €" },
    { name: "Vainilla Chai Latte Frío", price: "4,10 €" },
    { name: "Spiced Chai Latte Caliente", price: "4,00 €" },
    { name: "Spiced Chai Latte Frío", price: "4,10 €" },
  ],
};

const softDrinks: MenuGroup = {
  title: "Refrescos",
  items: [
    { name: "Coca-Cola Original", price: "2,80 €" },
    { name: "Coca-Cola Zero", price: "2,80 €" },
    { name: "Fanta", price: "2,80 €" },
    { name: "Nestea", price: "2,80 €" },
    { name: "Aquarius", price: "2,80 €" },
    { name: "Tónica", price: "2,80 €" },
  ],
};

const waters: MenuGroup = {
  title: "Aguas",
  items: [
    { name: "Agua", price: "2,00 €" },
    { name: "Agua con gas", price: "2,50 €" },
  ],
};

const kombucha: MenuGroup = {
  title: "Kombucha Miwi",
  items: [
    { name: "Kombucha Ginger and Lemon", price: "3,80 €" },
    { name: "Kombucha Wild Berries", price: "3,80 €" },
    { name: "Kombucha Lime and Mint", price: "3,80 €" },
  ],
};

const beers: MenuGroup = {
  title: "Cervezas",
  items: [
    { name: "Estrella Galicia · caña", price: "3,50 €" },
    { name: "Estrella Galicia · doble", price: "4,00 €" },
    { name: "Estrella Galicia sin gluten", price: "3,50 €" },
    { name: "Estrella Galicia 0,0", price: "3,00 €" },
    { name: "Cerveza 1906", price: "4,30 €" },
    { name: "Clarita", price: "4,50 €" },
  ],
};

const wines: MenuGroup = {
  title: "Vinos por copa",
  items: [
    { name: "Verdejo", price: "3,50 €" },
    { name: "Rioja", price: "3,50 €" },
  ],
};

function MenuList({ group, translate, compact = false, subtleHeading = false }: { group: MenuGroup; translate: (text?: string) => string | undefined; compact?: boolean; subtleHeading?: boolean }) {
  return (
    <div className={`menu-list ${compact ? "menu-list--compact" : ""} ${subtleHeading ? "menu-list--subtle" : ""}`}>
      <div className="section-heading">
        {group.eyebrow && <p className="eyebrow">{translate(group.eyebrow)}</p>}
        <h2>{translate(group.title)}</h2>
        {group.intro && <p className="section-intro">{translate(group.intro)}</p>}
      </div>
      <div className="item-stack">
        {group.items.map((item, index) => (
          <article className="menu-item" key={`${item.name}-${index}`}>
            <div className="item-line">
              <h3>{translate(item.name)}</h3>
              <span className="item-price">{item.price}</span>
            </div>
            {item.description && <p>{translate(item.description)}</p>}
          </article>
        ))}
      </div>
      {group.note && <p className="section-note">{translate(group.note)}</p>}
    </div>
  );
}

function ProductPhoto({ src, label, translate, priority = false, fit = "cover" }: { src: string; label: string; translate: (text?: string) => string | undefined; priority?: boolean; fit?: "cover" | "contain" | "focus" }) {
  return (
    <figure className={`product-photo product-photo--${fit}`}>
      <div className="photo-frame">
        <img src={src} alt={translate(label) ?? label} loading={priority ? "eager" : "lazy"} />
      </div>
      <figcaption>{translate(label)}</figcaption>
    </figure>
  );
}

function PhotoCarousel({ slides, label, translate, carouselPhotos, carouselView }: { slides: Array<{ src: string; label: string }>; label: string; translate: (text?: string) => string | undefined; carouselPhotos: string; carouselView: string }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  return (
    <figure className="product-carousel" aria-label={translate(label)}>
      <div className="carousel-frame">
        <img src={slide.src} alt={translate(slide.label) ?? slide.label} loading="lazy" />
      </div>
      <figcaption>{translate(slide.label)}</figcaption>
      {slides.length > 1 && <div className="carousel-nav" role="tablist" aria-label={`${carouselPhotos} ${translate(label)}`}>
        {slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            role="tab"
            aria-selected={activeSlide === index}
            aria-label={`${carouselView} ${translate(item.label)}`}
            className={activeSlide === index ? "carousel-dot is-active" : "carousel-dot"}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>}
    </figure>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("es");
  const [active, setActive] = useState("menu-del-dia");
  const [showTop, setShowTop] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const text = interfaceText[language];
  const translate = (value?: string) => language === "en" && value ? (englishTranslations[value] ?? value) : value;

  useEffect(() => {
    document.documentElement.lang = text.htmlLang;
    document.title = language === "en" ? "PLENO · Digital Menu" : "PLENO · Carta digital";
  }, [language, text.htmlLang]);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const header = document.querySelector<HTMLElement>(".site-header");
    const navigation = document.querySelector<HTMLElement>(".category-nav");
    let frame: number | null = null;

    const updateActiveSection = () => {
      frame = null;
      const readingLine = (header?.offsetHeight ?? 72) + (navigation?.offsetHeight ?? 66) + 8;
      let current = sections[0]?.id ?? "menu-del-dia";

      // A heading crossing the fixed navigation defines the active chapter.
      // Unlike intersection ratios, this also works for very long mobile sections.
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        current = section.id;
      }
      setActive(current);
      setShowTop(window.scrollY > 680);
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };
    const resizeObserver = new ResizeObserver(onScroll);
    sections.forEach((section) => resizeObserver.observe(section));
    if (header) resizeObserver.observe(header);
    if (navigation) resizeObserver.observe(navigation);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateActiveSection();
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const rail = document.querySelector<HTMLElement>(".category-rail");
    const selected = rail?.querySelector<HTMLElement>(".category-pill[aria-current='true']");
    if (!rail || !selected) return;
    if (active === navItems[0].id) {
      rail.scrollTo({ left: 0, behavior: "instant" });
      return;
    }
    const railBounds = rail.getBoundingClientRect();
    const selectedBounds = selected.getBoundingClientRect();
    const overflow = selectedBounds.left < railBounds.left
      ? selectedBounds.left - railBounds.left - 12
      : selectedBounds.right > railBounds.right
        ? selectedBounds.right - railBounds.right + 12
        : 0;
    if (overflow) rail.scrollBy({ left: overflow, behavior: "instant" });
  }, [active]);

  useEffect(() => {
    if (window.localStorage.getItem(WELCOME_STORAGE_KEY)) return;
    const timer = window.setTimeout(() => setShowWelcome(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showWelcome) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        window.localStorage.setItem(WELCOME_STORAGE_KEY, "seen");
        setShowWelcome(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showWelcome]);

  const goTo = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    if (navItems.some((item) => item.id === id)) setActive(id);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
  };

  const dismissWelcome = () => {
    window.localStorage.setItem(WELCOME_STORAGE_KEY, "seen");
    setShowWelcome(false);
  };

  return (
    <main>
      <header className="site-header" aria-label={text.headerLabel}>
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label={text.brandLabel}>
            <img src={assets.logo} alt="PLENO" />
          </a>
          <div className="language-switch" role="group" aria-label={text.languageLabel}>
            <button type="button" className={language === "es" ? "is-active" : ""} onClick={() => setLanguage("es")} aria-pressed={language === "es"}>ES</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={language === "en" ? "is-active" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          </div>
        </div>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-pronunciation">/ˈple.no/</p>
          <h1 id="hero-title">{text.heroTitle}</h1>
          <p className="hero-text">{text.heroText}</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img className="hero-food" src={assets.salmonBowl} alt="" fetchPriority="high" />
        </div>
      </section>

      <nav className="category-nav" aria-label={text.navLabel}>
        <div className="category-rail">
          <span className="index-title" aria-hidden="true">{text.indexTitle}</span>
          {navItems.map((item, index) => (
            <button
              type="button"
              key={item.id}
              onClick={() => goTo(item.id)}
              className={active === item.id ? "category-pill is-active" : "category-pill"}
              data-index={`0${index + 1}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {language === "en" ? item.labelEn ?? item.label : item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="menu-shell">
        <section className="menu-section menu-section--daily" id="menu-del-dia" aria-label={translate("Menú del día")}>
          <div className="section-number" aria-hidden="true">01</div>
          <div className="section-copy">
            <MenuList group={menuOfTheDay} translate={translate} />
          </div>
        </section>

        <section className="menu-section menu-section--panes" id="bagels-paninos" aria-label={language === "en" ? "Bagels and paninis" : "Bagels y paninos"}>
          <div className="section-number" aria-hidden="true">02</div>
          <div className="panes-flow">
            <div className="panes-chapter">
              <div className="section-copy">
                <MenuList group={bagels} translate={translate} />
                <MenuList group={newYorkBagels} translate={translate} compact />
              </div>
              <PhotoCarousel label="Bagels y paninos" translate={translate} carouselPhotos={text.carouselPhotos} carouselView={text.carouselView} slides={[
                { src: assets.bagel, label: "Bagel" },
                { src: assets.panino, label: "Panino" },
              ]} />
            </div>
          </div>
        </section>

        <section className="menu-section menu-section--panes" id="tostas" aria-label={translate("Tostas y croissants")}>
          <div className="section-number" aria-hidden="true">03</div>
          <div className="panes-flow">
            <div className="panes-chapter panes-chapter--reverse">
              <ProductPhoto src={assets.eggToast} label="Tosta de Aguacate & Huevo Poché" translate={translate} />
              <div className="section-copy">
                <div className="section-heading section-heading--chapter">
                  <h2>{translate("Tostas y croissants")}</h2>
                </div>
                <div className="sweet-groups">
                  <MenuList group={tostas} translate={translate} compact subtleHeading />
                  <div className="subsection-divider" />
                  <MenuList group={croissants} translate={translate} compact subtleHeading />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="menu-section menu-section--panes" id="brunch" aria-label="Brunch">
          <div className="section-number" aria-hidden="true">04</div>
          <div className="panes-flow">
            <div className="panes-chapter">
              <div className="section-copy">
                <MenuList group={brunch} translate={translate} />
              </div>
              <PhotoCarousel label="Brunch PLENO" translate={translate} carouselPhotos={text.carouselPhotos} carouselView={text.carouselView} slides={[
                { src: assets.brunchToast, label: "Brunch con tosta" },
                { src: assets.brunchBagel, label: "Brunch con bagel" },
                { src: assets.brunchPanino, label: "Brunch con panino" },
              ]} />
            </div>
          </div>
        </section>

        <section className="menu-section menu-section--salads" id="bowls-frios" aria-label={translate("Bowls fríos")}>
          <div className="section-number" aria-hidden="true">05</div>
          <ProductPhoto src={assets.coldBowl} label="BOWL AVOCADO" translate={translate} />
          <div className="section-copy">
            <MenuList group={saladBowls} translate={translate} />
            <div className="custom-salad-block">
              <MenuList group={customSalad} translate={translate} compact />
            </div>
          </div>
        </section>

        <section className="menu-section menu-section--bowls" id="bowls-calientes" aria-label={translate("Bowls calientes")}>
          <div className="section-number" aria-hidden="true">06</div>
          <div className="section-copy">
            <MenuList group={marketBowls} translate={translate} />
          </div>
          <ProductPhoto src={assets.beefBowl} label="Steak Bowl" translate={translate} priority />
        </section>

        <section className="menu-section menu-section--sweet menu-section--protein" id="acai-protein" aria-label={language === "en" ? "Açaí or Protein Bowl" : "Açaí o protein bowl"}>
          <div className="section-number" aria-hidden="true">07</div>
          <div className="section-copy section-copy--paired protein-layout">
            <div className="protein-chapter">
              <MenuList group={acai} translate={translate} />
              <ProductPhoto src={assets.acai} label="Açaí Bowl" translate={translate} />
            </div>
            <div className="protein-chapter">
              <MenuList group={smoothies} translate={translate} />
              <ProductPhoto src={assets.smoothies} label="Shakes de proteína" translate={translate} fit="focus" />
            </div>
          </div>
        </section>

        <section className="menu-section menu-section--sweet" id="dulces" aria-label={translate("Dulces")}>
          <div className="section-number" aria-hidden="true">08</div>
          <div className="section-copy">
            <MenuList group={sweet} translate={translate} />
          </div>
        </section>

        <section className="menu-section menu-section--drinks" id="bebidas" aria-label={translate("Bebidas")}>
          <div className="section-number" aria-hidden="true">09</div>
          <div className="section-copy drinks-layout">
            <MenuList group={juices} translate={translate} />
            <div className="drink-photos" aria-label={language === "en" ? "PLENO drinks" : "Bebidas PLENO"}>
              <ProductPhoto src={assets.juices} label="Zumos naturales" translate={translate} fit="focus" />
            </div>
            <div className="subsection-divider" />
            <MenuList group={coffee} translate={translate} compact />
            <MenuList group={softDrinks} translate={translate} compact subtleHeading />
            <MenuList group={waters} translate={translate} compact subtleHeading />
            <MenuList group={kombucha} translate={translate} compact subtleHeading />
            <MenuList group={beers} translate={translate} compact subtleHeading />
            <MenuList group={wines} translate={translate} compact subtleHeading />
          </div>
          <PhotoCarousel label="Café PLENO" translate={translate} carouselPhotos={text.carouselPhotos} carouselView={text.carouselView} slides={[
            { src: assets.coffee, label: "Café PLENO" },
          ]} />
        </section>
      </div>

      <section className="community-section" aria-label={text.communityLabel}>
        <a className="review-card" href="https://g.page/r/CULdYcpP4womEBE/review" target="_blank" rel="noreferrer">
          <span className="eyebrow">{text.reviewEyebrow}</span>
          <h2>{text.reviewTitle}</h2>
          <p>{text.reviewText}</p>
          <span className="community-link">{text.reviewCta} <ExternalLink size={17} aria-hidden="true" /></span>
        </a>
        <div className="club-card" id="healthy-social-club">
          <span className="eyebrow">{text.clubEyebrow}</span>
          <h2>Good food.<br /><em>Better mood.</em></h2>
          <p>{text.clubText}</p>
          <a className="club-cta" href={CLUB_PLENO_URL} target="_blank" rel="noreferrer">
            <Star size={15} fill="currentColor" aria-hidden="true" /> {text.clubCta} <ExternalLink size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <img src={assets.logo} alt="PLENO" />
        <p>Good food. Better mood.</p>
      </footer>

      <button
        className={showTop ? "top-button is-visible" : "top-button"}
        type="button"
        onClick={() => goTo("inicio")}
        aria-label={text.topLabel}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>

      {showWelcome && (
        <div className="welcome-overlay" role="presentation">
          <section className="welcome-dialog" role="dialog" aria-modal="true" aria-labelledby="welcome-title" aria-describedby="welcome-copy">
            <button className="welcome-dismiss" type="button" onClick={dismissWelcome} aria-label={text.closeWelcome}>
              <X size={20} aria-hidden="true" />
            </button>
            <p className="eyebrow">Club Pleno</p>
            <p className="welcome-points" aria-hidden="true">+10</p>
            <h2 id="welcome-title">{text.welcomeTitle}</h2>
            <p id="welcome-copy">{text.welcomeText}</p>
            <a className="welcome-cta" href={CLUB_PLENO_URL} target="_blank" rel="noreferrer" onClick={dismissWelcome}>
              {text.welcomeCta} <ExternalLink size={18} aria-hidden="true" />
            </a>
            <button className="welcome-secondary" type="button" onClick={dismissWelcome}>{text.welcomeDismiss}</button>
          </section>
        </div>
      )}
    </main>
  );
}
