export type TrackId = 'trailblazer' | 'explorer' | 'pathfinder';
export type EslMode = 'off' | 'bilingual' | 'visual_esl';
export type ThemeId = 'bakery' | 'hoops' | 'desert' | 'space';

export interface VocabCard {
  en: string;
  es: string;
  cognate: boolean;
  kidDefEn: string;
  kidDefEs: string;
  example: string;
}

export interface SentenceFrame {
  en: string;
  es: string;
}

export interface EnvisionTopic {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  ccss: string;
  domain: string;
  bigIdea: string;
  vocab: VocabCard[];
  sentenceFrames: SentenceFrame[];
  praise: Record<TrackId, string>;
}

export interface TrackMeta {
  id: TrackId;
  studentName: string;
  teacherBand: string;
  focus: string;
  badgeShape: 'compass' | 'star' | 'rocket';
}

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  settingEn: string;
  settingEs: string;
  itemPluralEn: string;
  itemPluralEs: string;
  unitEn: string;
  unitEs: string;
  characterA: string;
  characterB: string;
}

export const TRACKS: Record<TrackId, TrackMeta> = {
  trailblazer: {
    id: 'trailblazer',
    studentName: 'Trailblazers',
    teacherBand: 'Grade 2–3 Bridge',
    focus: 'Concrete visual models, friendly numbers, and step-by-step confidence builders toward today’s Grade 5 concept.',
    badgeShape: 'compass',
  },
  explorer: {
    id: 'explorer',
    studentName: 'Explorers',
    teacherBand: 'Grade 5 Core (enVision)',
    focus: 'Grade-level Common Core mastery aligned directly to enVision Mathematics Solve & Share and Guided Practice.',
    badgeShape: 'star',
  },
  pathfinder: {
    id: 'pathfinder',
    studentName: 'Pathfinders',
    teacherBand: 'Grade 6–7 Stretch',
    focus: 'Multi-step reasoning, ratios, algebraic thinking, and Math Detective error analysis—same lesson theme, deeper challenge.',
    badgeShape: 'rocket',
  },
};

export const THEMES: Record<ThemeId, ThemeMeta> = {
  bakery: {
    id: 'bakery',
    name: 'Neighborhood Bakery',
    settingEn: 'the neighborhood bakery',
    settingEs: 'la panadería del barrio',
    itemPluralEn: 'trays of pan dulce',
    itemPluralEs: 'charolas de pan dulce',
    unitEn: 'cups of flour',
    unitEs: 'tazas de harina',
    characterA: 'Mateo',
    characterB: 'Maya',
  },
  hoops: {
    id: 'hoops',
    name: 'Championship Hoops',
    settingEn: 'the championship basketball court',
    settingEs: 'la cancha del campeonato de baloncesto',
    itemPluralEn: 'team warm-up drills',
    itemPluralEs: 'ejercicios del equipo',
    unitEn: 'liters of water',
    unitEs: 'litros de agua',
    characterA: 'Devon',
    characterB: 'Sofía',
  },
  desert: {
    id: 'desert',
    name: 'Desert Trail Expedition',
    settingEn: 'the desert trail camp',
    settingEs: 'el campamento del sendero del desierto',
    itemPluralEn: 'trail supply packs',
    itemPluralEs: 'mochilas de exploración',
    unitEn: 'miles of trail',
    unitEs: 'millas de sendero',
    characterA: 'Elena',
    characterB: 'Noah',
  },
  space: {
    id: 'space',
    name: 'Space Station Mission',
    settingEn: 'the lunar science station',
    settingEs: 'la estación científica lunar',
    itemPluralEn: 'solar battery cells',
    itemPluralEs: 'celdas de batería solar',
    unitEn: 'kilograms of gear',
    unitEs: 'kilogramos de equipo',
    characterA: 'Camila',
    characterB: 'Liam',
  },
};

export const ENVISION_TOPICS: EnvisionTopic[] = [
  {
    id: 1,
    code: 'Topic 1',
    title: 'Understand Place Value',
    shortTitle: 'Place Value & Decimals',
    ccss: '5.NBT.A.1–4',
    domain: 'Place Value & Decimals',
    bigIdea: 'Every place to the left is 10 times as great, and every place to the right is 1/10 as much.',
    vocab: [
      { en: 'Place Value', es: 'Valor posicional', cognate: false, kidDefEn: 'What a digit is worth based on its spot.', kidDefEs: 'Cuánto vale un dígito según su posición.', example: 'In 4.35, the 3 is 3 tenths (0.3)' },
      { en: 'Decimal', es: 'Decimal', cognate: true, kidDefEn: 'A number showing parts smaller than one whole.', kidDefEs: 'Un número que muestra partes menores que un entero.', example: '0.45 = 45 hundredths' },
      { en: 'Exponent', es: 'Exponente', cognate: true, kidDefEn: 'Tells how many times to multiply the base by itself.', kidDefEs: 'Indica cuántas veces multiplicar la base por sí misma.', example: '10³ = 10 × 10 × 10 = 1,000' },
    ],
    sentenceFrames: [
      { en: 'The digit ___ is in the ___ place, so its value is ___.', es: 'El dígito ___ está en el lugar de ___, así que su valor es ___.' },
      { en: 'When I multiply by 10, each digit shifts one place to the ___.', es: 'Cuando multiplico por 10, cada dígito se mueve un lugar hacia la ___.' },
    ],
    praise: {
      trailblazer: 'You used the place-value chart like a pro to see exactly what every digit is worth.',
      explorer: 'You connected powers of 10 and decimal place value cleanly—strong 5th-grade reasoning.',
      pathfinder: 'You reasoned across scientific-scale powers of 10 and explained why digits shift.',
    },
  },
  {
    id: 2,
    code: 'Topic 2',
    title: 'Use Models and Strategies to Add and Subtract Decimals',
    shortTitle: 'Add & Subtract Decimals',
    ccss: '5.NBT.B.7',
    domain: 'Place Value & Decimals',
    bigIdea: 'Line up place values—tenths with tenths, hundredths with hundredths—just like whole numbers.',
    vocab: [
      { en: 'Estimate', es: 'Estimar', cognate: true, kidDefEn: 'Find a close, sensible answer before calculating.', kidDefEs: 'Encontrar una respuesta cercana antes de calcular.', example: '3.9 + 2.1 ≈ 4 + 2 = 6' },
      { en: 'Hundredths', es: 'Centésimos', cognate: true, kidDefEn: 'One part when a whole is split into 100 equal squares.', kidDefEs: 'Una parte cuando un entero se divide en 100 partes iguales.', example: '0.07 = 7 hundredths' },
      { en: 'Regroup', es: 'Reagrupar', cognate: true, kidDefEn: 'Trade 10 smaller units for 1 larger unit.', kidDefEs: 'Cambiar 10 unidades pequeñas por 1 unidad mayor.', example: '10 tenths = 1 whole' },
    ],
    sentenceFrames: [
      { en: 'I lined up the decimal points so I added ___ with ___.', es: 'Alineé los puntos decimales para sumar ___ con ___.' },
      { en: 'My estimate is ___, so my exact answer ___ makes sense.', es: 'Mi estimación es ___, así que mi respuesta exacta ___ tiene sentido.' },
    ],
    praise: {
      trailblazer: 'You kept your decimal points aligned and checked your work step by step.',
      explorer: 'Your estimate matched your exact sum—solid decimal fluency.',
      pathfinder: 'You balanced a multi-step decimal budget and caught the exact difference.',
    },
  },
  {
    id: 3,
    code: 'Topic 3',
    title: 'Fluently Multiply Multi-Digit Whole Numbers',
    shortTitle: 'Multiply Whole Numbers',
    ccss: '5.NBT.B.5',
    domain: 'Whole-Number Operations',
    bigIdea: 'Break large factors into place-value parts (area model / partial products) to multiply accurately.',
    vocab: [
      { en: 'Product', es: 'Producto', cognate: true, kidDefEn: 'The answer to a multiplication problem.', kidDefEs: 'El resultado de una multiplicación.', example: '24 × 15 = 360' },
      { en: 'Partial Product', es: 'Producto parcial', cognate: true, kidDefEn: 'Each smaller box in an area model before you add them.', kidDefEs: 'Cada parte pequeña del modelo de área antes de sumar.', example: '20 × 10 = 200' },
      { en: 'Factor', es: 'Factor', cognate: true, kidDefEn: 'A number you multiply to get a product.', kidDefEs: 'Un número que multiplicas para obtener un producto.', example: 'In 18 × 12, 18 and 12 are factors' },
    ],
    sentenceFrames: [
      { en: 'I broke ___ into ___ + ___ to make multiplication easier.', es: 'Descompuse ___ en ___ + ___ para facilitar la multiplicación.' },
      { en: 'First I multiplied ___, then I added the partial products to get ___.', es: 'Primero multipliqué ___, luego sumé los productos parciales y obtuve ___.' },
    ],
    praise: {
      trailblazer: 'Breaking numbers into tens and ones made a huge problem totally manageable!',
      explorer: 'Clean partial products and zero place-value slips—champion work.',
      pathfinder: 'You scaled multi-step totals and proved the missing factor with precision.',
    },
  },
  {
    id: 4,
    code: 'Topic 4',
    title: 'Use Models and Strategies to Multiply Decimals',
    shortTitle: 'Multiply Decimals',
    ccss: '5.NBT.B.7',
    domain: 'Place Value & Decimals',
    bigIdea: 'Multiply as whole numbers, then use estimation and place-value sense to place the decimal point.',
    vocab: [
      { en: 'Area Model', es: 'Modelo de área', cognate: true, kidDefEn: 'A rectangle split into parts to picture multiplication.', kidDefEs: 'Un rectángulo dividido en partes para visualizar la multiplicación.', example: '2.5 × 4 = (2×4) + (0.5×4)' },
      { en: 'Tenths', es: 'Décimos', cognate: true, kidDefEn: 'One part out of 10 equal parts of a whole.', kidDefEs: 'Una parte de 10 partes iguales de un entero.', example: '0.6 = 6 tenths' },
      { en: 'Reasonable', es: 'Razonable', cognate: true, kidDefEn: 'An answer that makes sense next to your estimate.', kidDefEs: 'Una respuesta que tiene sentido junto a tu estimación.', example: '3.2 × 4 should be close to 12' },
    ],
    sentenceFrames: [
      { en: 'Because ___ is close to ___, the decimal point belongs ___.', es: 'Como ___ está cerca de ___, el punto decimal va ___.' },
      { en: 'Multiplying by a decimal less than 1 makes the product ___.', es: 'Multiplicar por un decimal menor que 1 hace que el producto sea ___.' },
    ],
    praise: {
      trailblazer: 'You pictured repeated decimal groups cleanly and nailed the total.',
      explorer: 'You used estimation to prove where the decimal point belongs—no guessing!',
      pathfinder: 'You handled decimal scaling and unit pricing like a middle-school analyst.',
    },
  },
  {
    id: 5,
    code: 'Topic 5',
    title: 'Use Models and Strategies to Divide Whole Numbers',
    shortTitle: 'Divide Whole Numbers',
    ccss: '5.NBT.B.6',
    domain: 'Whole-Number Operations',
    bigIdea: 'Division splits a total into equal groups; partial quotients let every learner build up safely.',
    vocab: [
      { en: 'Quotient', es: 'Cociente', cognate: true, kidDefEn: 'The answer to a division problem.', kidDefEs: 'El resultado de una división.', example: '144 ÷ 12 = 12' },
      { en: 'Divisor', es: 'Divisor', cognate: true, kidDefEn: 'The number you are dividing by.', kidDefEs: 'El número por el cual estás dividiendo.', example: 'In 96 ÷ 8, the divisor is 8' },
      { en: 'Remainder', es: 'Residuo', cognate: true, kidDefEn: 'What is left over when equal groups are made.', kidDefEs: 'Lo que sobra después de formar grupos iguales.', example: '25 ÷ 4 = 6 R1' },
    ],
    sentenceFrames: [
      { en: 'I checked my quotient by multiplying ___ × ___ = ___.', es: 'Comprobé mi cociente multiplicando ___ × ___ = ___.' },
      { en: 'The remainder means we need ___ because ___.', es: 'El residuo significa que necesitamos ___ porque ___.' },
    ],
    praise: {
      trailblazer: 'You used friendly chunks to divide step by step and verified with multiplication.',
      explorer: 'Two-digit division handled calmly with partial quotients—great control.',
      pathfinder: 'You interpreted the remainder in context and solved the inverse constraint.',
    },
  },
  {
    id: 6,
    code: 'Topic 6',
    title: 'Use Models and Strategies to Divide Decimals',
    shortTitle: 'Divide Decimals',
    ccss: '5.NBT.B.7',
    domain: 'Place Value & Decimals',
    bigIdea: 'Equivalent scaling (multiplying dividend and divisor by the same power of 10) turns decimal division into whole-number division.',
    vocab: [
      { en: 'Dividend', es: 'Dividendo', cognate: true, kidDefEn: 'The total amount being shared equally.', kidDefEs: 'La cantidad total que se reparte en partes iguales.', example: 'In 12.6 ÷ 3, 12.6 is the dividend' },
      { en: 'Equivalent', es: 'Equivalente', cognate: true, kidDefEn: 'Having the exact same value.', kidDefEs: 'Que tiene exactamente el mismo valor.', example: '4.8 ÷ 0.6 = 48 ÷ 6 = 8' },
      { en: 'Unit Rate', es: 'Tasa unitaria', cognate: true, kidDefEn: 'The cost or amount for exactly 1 item.', kidDefEs: 'El costo o cantidad por exactamente 1 artículo.', example: '$7.50 for 3 = $2.50 each' },
    ],
    sentenceFrames: [
      { en: 'I multiplied both numbers by 10 to make an equivalent problem: ___.', es: 'Multipliqué ambos números por 10 para hacer un problema equivalente: ___.' },
      { en: 'Each single item costs ___ because ___ ÷ ___ = ___.', es: 'Cada artículo cuesta ___ porque ___ ÷ ___ = ___.' },
    ],
    praise: {
      trailblazer: 'Sharing money and decimals equally made total sense with your model.',
      explorer: 'You scaled the divisor into a whole number cleanly and checked your decimal.',
      pathfinder: 'You compared two unit rates accurately to find the smarter deal.',
    },
  },
  {
    id: 7,
    code: 'Topic 7',
    title: 'Use Equivalent Fractions to Add and Subtract Fractions',
    shortTitle: 'Add & Subtract Fractions',
    ccss: '5.NF.A.1–2',
    domain: 'Fractions',
    bigIdea: 'Before adding or subtracting fractions, rename them with a common denominator so all pieces are the same size.',
    vocab: [
      { en: 'Denominator', es: 'Denominador', cognate: true, kidDefEn: 'Bottom number: how many equal pieces make 1 whole.', kidDefEs: 'Número de abajo: cuántas partes iguales forman 1 entero.', example: 'In 3/4, the denominator is 4' },
      { en: 'Numerator', es: 'Numerador', cognate: true, kidDefEn: 'Top number: how many equal pieces we count.', kidDefEs: 'Número de arriba: cuántas partes iguales contamos.', example: 'In 3/4, the numerator is 3' },
      { en: 'Common Denominator', es: 'Denominador común', cognate: true, kidDefEn: 'The same bottom number so pieces match in size.', kidDefEs: 'El mismo número abajo para que las partes sean del mismo tamaño.', example: '1/2 = 2/4, so 1/2 + 1/4 = 3/4' },
      { en: 'Equivalent Fraction', es: 'Fracción equivalente', cognate: true, kidDefEn: 'Different numbers that show the exact same amount.', kidDefEs: 'Números diferentes que representan la misma cantidad.', example: '2/3 = 4/6' },
    ],
    sentenceFrames: [
      { en: 'I renamed ___ as ___ so both fractions have the same denominator ___.', es: 'Cambié ___ a ___ para que ambas fracciones tengan el mismo denominador ___.' },
      { en: 'I know my sum is reasonable because ___ is close to ___.', es: 'Sé que mi suma es razonable porque ___ está cerca de ___.' },
    ],
    praise: {
      trailblazer: 'You used the fraction bars to see equal-sized pieces—that is the heart of all fraction math!',
      explorer: 'You found the common denominator cleanly and simplified your final fraction.',
      pathfinder: 'You balanced mixed-number differences and spotted the exact hidden error.',
    },
  },
  {
    id: 8,
    code: 'Topic 8',
    title: 'Apply Understanding of Multiplication to Multiply Fractions',
    shortTitle: 'Multiply Fractions',
    ccss: '5.NF.B.4–6',
    domain: 'Fractions',
    bigIdea: 'Multiplying a fraction means taking a part of a part; an area model makes every product visible.',
    vocab: [
      { en: 'Scaling', es: 'Escala', cognate: true, kidDefEn: 'Seeing if a product grows bigger or shrinks smaller than the starting number.', kidDefEs: 'Ver si un producto crece o se hace más pequeño que el número inicial.', example: '6 × 1/2 = 3 (shrinks!)' },
      { en: 'Mixed Number', es: 'Número mixto', cognate: true, kidDefEn: 'A whole number paired with a fraction.', kidDefEs: 'Un número entero junto con una fracción.', example: '2 1/4' },
      { en: 'Area', es: 'Área', cognate: true, kidDefEn: 'Space inside a rectangle: length × width.', kidDefEs: 'Espacio dentro de un rectángulo: largo × ancho.', example: '1/2 × 3/4 = 3/8 sq unit' },
    ],
    sentenceFrames: [
      { en: 'Taking ___ of ___ means I multiply ___ × ___.', es: 'Tomar ___ de ___ significa multiplicar ___ × ___.' },
      { en: 'The product is smaller than ___ because I multiplied by a fraction less than 1.', es: 'El producto es menor que ___ porque multipliqué por una fracción menor que 1.' },
    ],
    praise: {
      trailblazer: 'You connected repeated fraction groups to multiplication with complete clarity.',
      explorer: 'Your area model matched your fraction product and simplified cleanly.',
      pathfinder: 'You scaled fractional dimensions and solved multi-step recipe ratios.',
    },
  },
  {
    id: 9,
    code: 'Topic 9',
    title: 'Apply Understanding of Division to Divide Fractions',
    shortTitle: 'Divide Fractions',
    ccss: '5.NF.B.7',
    domain: 'Fractions',
    bigIdea: 'A fraction a/b is division (a ÷ b), and dividing by a unit fraction asks how many small pieces fit inside.',
    vocab: [
      { en: 'Unit Fraction', es: 'Fracción unitaria', cognate: true, kidDefEn: 'A fraction with 1 in the numerator.', kidDefEs: 'Una fracción con 1 en el numerador.', example: '1/3, 1/4, 1/5' },
      { en: 'Equal Shares', es: 'Partes iguales', cognate: false, kidDefEn: 'Splitting a total fairly so everyone gets the exact same size.', kidDefEs: 'Repartir un total de manera justa para que todos reciban lo mismo.', example: '3 pies ÷ 4 friends = 3/4 pie each' },
      { en: 'Reciprocal', es: 'Recíproco', cognate: true, kidDefEn: 'Two numbers whose product equals 1.', kidDefEs: 'Dos números cuyo producto es igual a 1.', example: '1/4 and 4' },
    ],
    sentenceFrames: [
      { en: 'Each whole has ___ pieces of size ___, so ___ wholes make ___ pieces.', es: 'Cada entero tiene ___ partes de tamaño ___, así que ___ enteros dan ___ partes.' },
      { en: 'When ___ wholes are shared by ___ people, each person gets ___.', es: 'Cuando ___ enteros se reparten entre ___ personas, cada una recibe ___.' },
    ],
    praise: {
      trailblazer: 'You pictured fair sharing so clearly—now fractions feel like real life!',
      explorer: 'You separated whole ÷ unit fraction from unit fraction ÷ whole without getting tricked.',
      pathfinder: 'You generalized fraction division to non-unit divisors with rock-solid proof.',
    },
  },
  {
    id: 10,
    code: 'Topic 10',
    title: 'Represent and Interpret Data',
    shortTitle: 'Line Plots & Data',
    ccss: '5.MD.B.2',
    domain: 'Measurement & Data',
    bigIdea: 'Line plots organize fractional measurements so we can redistribute totals and compare spreads visually.',
    vocab: [
      { en: 'Line Plot', es: 'Diagrama de puntos', cognate: false, kidDefEn: 'A number line with X marks showing how often each value appears.', kidDefEs: 'Una recta numérica con marcas X que muestra cuántas veces aparece cada dato.', example: 'Three X marks above 1/2' },
      { en: 'Data', es: 'Datos', cognate: true, kidDefEn: 'Collected measurements or facts.', kidDefEs: 'Medidas o información recopilada.', example: 'Heights measured to 1/4 inch' },
      { en: 'Fair Share (Mean)', es: 'Reparto justo (Promedio)', cognate: false, kidDefEn: 'Redistributing the total equally across every data point.', kidDefEs: 'Repartir el total en partes iguales entre todos los datos.', example: 'Total ÷ number of X marks' },
    ],
    sentenceFrames: [
      { en: 'The most common measurement on the line plot is ___.', es: 'La medida más común en el diagrama es ___.' },
      { en: 'The total of all measurements is ___, and the fair share is ___.', es: 'El total de todas las medidas es ___, y el reparto justo es ___.' },
    ],
    praise: {
      trailblazer: 'You read every X on the line plot carefully and counted accurately.',
      explorer: 'You combined fractional data points and calculated the exact total cleanly.',
      pathfinder: 'You redistributed fractional data to find the exact mean and range.',
    },
  },
  {
    id: 11,
    code: 'Topic 11',
    title: 'Understand Volume Concepts',
    shortTitle: 'Volume of Prisms',
    ccss: '5.MD.C.3–5',
    domain: 'Measurement & Data',
    bigIdea: 'Volume counts the unit cubes filling a 3D rectangular prism: V = length × width × height (or Base × height).',
    vocab: [
      { en: 'Volume', es: 'Volumen', cognate: true, kidDefEn: 'The amount of 3D space inside a solid figure.', kidDefEs: 'La cantidad de espacio 3D dentro de una figura sólida.', example: 'V = 4 × 3 × 2 = 24 cubic units' },
      { en: 'Cubic Unit', es: 'Unidad cúbica', cognate: true, kidDefEn: 'A 1×1×1 cube used to measure volume.', kidDefEs: 'Un cubo de 1×1×1 usado para medir el volumen.', example: 'cubic inches (in³)' },
      { en: 'Composite Figure', es: 'Figura compuesta', cognate: true, kidDefEn: 'Two or more rectangular prisms joined together.', kidDefEs: 'Dos o más prismas rectangulares unidos.', example: 'Add Box A + Box B' },
    ],
    sentenceFrames: [
      { en: 'The bottom layer holds ___ cubes, and there are ___ layers, so V = ___.', es: 'La capa de abajo tiene ___ cubos y hay ___ capas, así que V = ___.' },
      { en: 'I split the figure into two prisms with volumes ___ and ___.', es: 'Dividí la figura en dos prismas con volúmenes ___ y ___.' },
    ],
    praise: {
      trailblazer: 'Counting one layer first and multiplying by the layers unlocked 3D volume!',
      explorer: 'You split the composite prism cleanly with zero overlapping cubes.',
      pathfinder: 'You solved for a missing dimension and analyzed how scaling doubles volume.',
    },
  },
  {
    id: 12,
    code: 'Topic 12',
    title: 'Convert Measurements',
    shortTitle: 'Convert Measurements',
    ccss: '5.MD.A.1',
    domain: 'Measurement & Data',
    bigIdea: 'Large-to-small units multiply (more small pieces fit); small-to-large units divide (fewer big units needed).',
    vocab: [
      { en: 'Convert', es: 'Convertir', cognate: true, kidDefEn: 'Change from one measurement unit to another equivalent unit.', kidDefEs: 'Cambiar de una unidad de medida a otra equivalente.', example: '3 feet = 36 inches' },
      { en: 'Metric System', es: 'Sistema métrico', cognate: true, kidDefEn: 'Base-10 units like meters, liters, and grams.', kidDefEs: 'Unidades en base 10 como metros, litros y gramos.', example: '1 km = 1,000 m' },
      { en: 'Customary Units', es: 'Unidades habituales', cognate: false, kidDefEn: 'U.S. units like inches, feet, yards, cups, and pounds.', kidDefEs: 'Unidades de EE. UU. como pulgadas, pies, tazas y libras.', example: '1 pound = 16 ounces' },
    ],
    sentenceFrames: [
      { en: 'Since ___ is larger than ___, I multiply by ___.', es: 'Como ___ es más grande que ___, multiplico por ___.' },
      { en: 'Since ___ is smaller than ___, I divide by ___.', es: 'Como ___ es más pequeño que ___, divido entre ___.' },
    ],
    praise: {
      trailblazer: 'You remembered whether to multiply or divide—measurement conversion mastered!',
      explorer: 'You converted cleanly across metric and customary units in multi-step problems.',
      pathfinder: 'You chained two-step unit conversions and rates like an engineer.',
    },
  },
  {
    id: 13,
    code: 'Topic 13',
    title: 'Write and Interpret Numerical Expressions',
    shortTitle: 'Order of Operations',
    ccss: '5.OA.A.1–2',
    domain: 'Algebra & Geometry',
    bigIdea: 'Parentheses and the order of operations ensure everyone in the world gets the exact same value for an expression.',
    vocab: [
      { en: 'Expression', es: 'Expresión numérica', cognate: true, kidDefEn: 'A math phrase with numbers and operations (no equals sign).', kidDefEs: 'Una frase matemática con números y operaciones (sin signo igual).', example: '3 × (8 + 4)' },
      { en: 'Parentheses', es: 'Paréntesis', cognate: true, kidDefEn: 'Grouping symbols ( ) that tell you what to compute first.', kidDefEs: 'Símbolos ( ) que indican qué calcular primero.', example: '(6 + 2) × 5 = 40' },
      { en: 'Evaluate', es: 'Evaluar', cognate: true, kidDefEn: 'Find the single numerical value of an expression.', kidDefEs: 'Encontrar el valor numérico de una expresión.', example: 'Evaluate 4 + 3 × 2 → 10' },
    ],
    sentenceFrames: [
      { en: 'First I evaluated inside the parentheses: ___.', es: 'Primero evalué dentro de los paréntesis: ___.' },
      { en: 'Without parentheses the answer changes because ___.', es: 'Sin paréntesis la respuesta cambia porque ___.' },
    ],
    praise: {
      trailblazer: 'Doing what is inside the parentheses first kept every step crystal clear!',
      explorer: 'You translated words straight into accurate expressions and evaluated cleanly.',
      pathfinder: 'You placed grouping symbols strategically and proved algebraic equivalence.',
    },
  },
  {
    id: 14,
    code: 'Topic 14',
    title: 'Graph Points on the Coordinate Plane',
    shortTitle: 'Coordinate Plane',
    ccss: '5.G.A.1–2',
    domain: 'Algebra & Geometry',
    bigIdea: 'Ordered pairs (x, y) always walk across the horizontal x-axis first, then climb up the vertical y-axis.',
    vocab: [
      { en: 'Ordered Pair', es: 'Par ordenado', cognate: true, kidDefEn: 'Two numbers (x, y) that give an exact map address.', kidDefEs: 'Dos números (x, y) que dan una dirección exacta en el mapa.', example: '(4, 6) → over 4, up 6' },
      { en: 'Origin', es: 'Origen', cognate: true, kidDefEn: 'The starting corner (0, 0) where both axes meet.', kidDefEs: 'El punto inicial (0, 0) donde se cruzan los ejes.', example: '(0, 0)' },
      { en: 'Axis (x / y)', es: 'Eje (x / y)', cognate: false, kidDefEn: 'The horizontal (x) and vertical (y) number lines.', kidDefEs: 'Las rectas numéricas horizontal (x) y vertical (y).', example: 'x goes across, y goes up' },
    ],
    sentenceFrames: [
      { en: 'To plot (___, ___), I start at the origin, move ___ right, and ___ up.', es: 'Para ubicar (___, ___), empiezo en el origen, avanzo ___ a la derecha y ___ hacia arriba.' },
      { en: 'The distance between the two points is ___ units.', es: 'La distancia entre los dos puntos es de ___ unidades.' },
    ],
    praise: {
      trailblazer: 'Over first, then up—you read the map coordinates without flipping a single pair!',
      explorer: 'You plotted ordered pairs and measured real map distances accurately.',
      pathfinder: 'You found the missing rectangle vertex and calculated perimeter on the grid.',
    },
  },
  {
    id: 15,
    code: 'Topic 15',
    title: 'Algebra: Analyze Patterns and Relationships',
    shortTitle: 'Patterns & Algebra',
    ccss: '5.OA.B.3',
    domain: 'Algebra & Geometry',
    bigIdea: 'Two numerical patterns generated by rules reveal a steady relationship you can write as a formula and graph.',
    vocab: [
      { en: 'Pattern', es: 'Patrón', cognate: true, kidDefEn: 'Numbers that follow a repeatable rule.', kidDefEs: 'Números que siguen una regla repetible.', example: '3, 6, 9, 12 (+3 each step)' },
      { en: 'Rule', es: 'Regla', cognate: false, kidDefEn: 'The math instruction that creates each next number.', kidDefEs: 'La instrucción matemática que crea cada número siguiente.', example: 'Multiply by 2, then add 1' },
      { en: 'Corresponding Terms', es: 'Términos correspondientes', cognate: true, kidDefEn: 'Numbers in the same position across two patterns.', kidDefEs: 'Números en la misma posición en dos patrones.', example: '(2, 6), (4, 12)' },
    ],
    sentenceFrames: [
      { en: 'The rule for Pattern A is ___, and Pattern B is always ___ times Pattern A.', es: 'La regla del Patrón A es ___, y el Patrón B es siempre ___ veces el Patrón A.' },
      { en: 'For step ___, I predict the output will be ___.', es: 'En el paso ___, predigo que el resultado será ___.' },
    ],
    praise: {
      trailblazer: 'You spotted the skip-counting rule right away and predicted the next number!',
      explorer: 'You linked two patterns into ordered pairs and stated the exact relationship.',
      pathfinder: 'You wrote a general linear rule y = mx + b to jump straight to step 20!',
    },
  },
  {
    id: 16,
    code: 'Topic 16',
    title: 'Geometric Measurement: Classify Two-Dimensional Figures',
    shortTitle: 'Classify 2D Figures',
    ccss: '5.G.B.3–4',
    domain: 'Algebra & Geometry',
    bigIdea: 'Shapes belong to a hierarchy of attributes: every square is a rectangle and a rhombus, and every rectangle is a parallelogram.',
    vocab: [
      { en: 'Quadrilateral', es: 'Cuadrilátero', cognate: true, kidDefEn: 'Any closed flat shape with 4 straight sides.', kidDefEs: 'Cualquier figura plana cerrada con 4 lados rectos.', example: 'Square, rectangle, trapezoid' },
      { en: 'Parallel', es: 'Paralelo', cognate: true, kidDefEn: 'Lines that stay the same distance apart and never cross.', kidDefEs: 'Líneas que siempre están a la misma distancia y nunca se cruzan.', example: 'Opposite sides of a rectangle' },
      { en: 'Hierarchy', es: 'Jerarquía', cognate: true, kidDefEn: 'A family tree showing which shapes fit inside bigger categories.', kidDefEs: 'Un árbol que muestra qué figuras pertenecen a categorías más grandes.', example: 'Square → Rectangle → Parallelogram' },
    ],
    sentenceFrames: [
      { en: 'This shape is always a ___ because it has ___.', es: 'Esta figura siempre es un ___ porque tiene ___.' },
      { en: 'Every ___ is a ___, but not every ___ is a ___.', es: 'Todo ___ es un ___, pero no todo ___ es un ___.' },
    ],
    praise: {
      trailblazer: 'You counted sides and right angles carefully to name every shape!',
      explorer: 'You used shape attributes to justify why a square sits inside multiple families.',
      pathfinder: 'You proved angle-sum and hierarchy statements like a geometry pro.',
    },
  },
];

export function getTopicById(id: number): EnvisionTopic {
  return ENVISION_TOPICS.find((t) => t.id === id) ?? ENVISION_TOPICS[6];
}
