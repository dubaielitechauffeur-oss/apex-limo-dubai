import type { Localized } from "@/lib/i18n-types";
import type { Service } from "@/data/services";

/**
 * Service pages supplied by the SEO agency (December 2026), English only.
 *
 * The copy is used as delivered. Body text (`longDescription`) uses the
 * service body syntax rendered by components/services/ServiceBody.tsx:
 *   "## Heading" → <h2>, "### Heading" → <h3>, lines starting "- " → a list,
 *   "![alt](placeholder)" → an image slot. A slot whose address is
 *   `placeholder` renders nothing until an editor uploads the photo in the
 *   Media Library and pastes its URL in place of the word `placeholder`
 *   (admin → Services → the service → Long description).
 *
 * Only English is set: every other locale falls back to English when read,
 * and the translation-coverage gate keeps these pages out of hreflang and the
 * localized sitemap until real translations exist.
 */

function en<T>(value: T): Localized<T> {
  return { en: value } as Localized<T>;
}

const img = (alt: string) => `![${alt}](placeholder)`;

const RATING_247 = { value: "24/7", label: en("Booking Support") };

export const AGENCY_SERVICES: Service[] = [
  // ── Staff Transportation ───────────────────────────────────────────────
  {
    slug: "staff-transportation",
    name: en("Staff Transportation"),
    tags: en(["Office Pickups", "Employee Drop-Offs", "Corporate Teams"]),
    image: {
      src: "/images/fleet/mercedes-v-class/mercedes-v-class-1.webp",
      alt: en("Mercedes-Benz V-Class chauffeur-driven vehicle for staff transportation in Dubai"),
    },
    tagline: en("Chauffeur-driven employee transportation"),
    heroSubtitle: en(
      "Businesses need reliable transportation to help employees travel between their homes, workplaces and other business locations. Apex Limo & Chauffeur Dubai offers chauffeur-driven transportation options for companies arranging employee journeys across Dubai."
    ),
    shortDescription: en(
      "Chauffeur-driven staff transportation in Dubai for scheduled office pickups, employee drop-offs and small corporate teams."
    ),
    ratingMetric: RATING_247,
    benefits: en([]),
    whyChoose: en([]),
    seo: {
      title: en("Staff Transportation Services in Dubai | Apex Limo"),
      description: en(
        "Staff transportation in Dubai for companies: scheduled office pickups, employee drop-offs and chauffeur-driven transfers for corporate teams. Request a quote."
      ),
      h1: en("Staff Transportation Services in Dubai"),
      headings: { faq: en("Staff Transportation FAQs") },
    },
    longDescription: en([
      "Whether your business requires scheduled office pickups, employee drop-offs or transportation for small corporate teams, you can discuss passenger numbers, pickup locations, preferred timings and vehicle requirements with our team.",
      "Our staff transportation arrangements are planned around the agreed journey, vehicle availability and booking requirements. Contact us to discuss a suitable transportation solution for your employees.",
      img("Chauffeur standing beside a black Mercedes-Benz S-Class for staff transportation in Dubai"),

      "## Professional Staff Transportation Services in Dubai",
      "Our staff transportation service is designed for businesses that need organized travel arrangements for their employees. Apex Limo & Chauffeur Dubai can discuss suitable chauffeur-driven vehicles based on passenger numbers, journey requirements, pickup locations and travel schedules.",
      img("Chauffeur opening the car door for a business employee in Dubai"),
      "### Professional Chauffeur-Driven Employee Transportation",
      "Employees can travel between agreed pickup points, offices and business destinations in a dedicated chauffeur-driven vehicle. Before confirming a booking, businesses can discuss the journey schedule, passenger requirements and available vehicle options with our team.",
      img("Professional chauffeur-driven employee transportation in Dubai"),
      "### Comfortable and Organized Employee Journeys",
      "A planned employee journey can help businesses coordinate transportation around working hours and agreed pickup locations. Companies can share their preferred schedule and travel requirements so the proposed arrangement can be reviewed before booking.",
      img("Organized employee journeys planned around working hours in Dubai"),

      "## Daily Staff Transportation for Employees",
      "Businesses with recurring employee travel requirements can enquire about Daily Staff Transportation Dubai. Arrangements can be discussed around office timings, employee pickup points, workplace destinations and journey frequency. The proposed schedule and vehicle availability should be confirmed before booking.",
      img("Daily staff transportation for employees in Dubai"),
      "### Scheduled Pickups and Office Transfers",
      "Companies can provide preferred pickup locations, office addresses, travel timings and expected passenger numbers. Our team can review the proposed route and discuss suitable pickup and drop-off arrangements, subject to vehicle availability and booking confirmation.",
      img("Scheduled employee pickups and office transfers in Dubai"),
      "### Planning Employee Commuting Arrangements",
      "When requesting Employee Transportation Dubai, businesses should share the number of employees travelling, journey frequency, pickup and drop-off locations, preferred timings and specific vehicle requirements. These details help the team assess the proposed journey and prepare a suitable quotation.",
      img("Planning employee commuting arrangements in Dubai"),

      "## Transportation Arrangements for Small Corporate Teams",
      "Businesses with small teams may require transportation between agreed pickup locations and workplaces. Apex Limo & Chauffeur Dubai can discuss suitable vehicle options and journey arrangements according to employee numbers, travel schedules and route requirements.",
      img("Transportation for small corporate teams in Dubai"),
      "### Transportation for Corporate Teams",
      "Companies arranging Corporate Staff Transport Dubai can share their team size, pickup locations, office destination and preferred schedule. Vehicle selection and the proposed arrangement depend on passenger capacity and availability.",
      img("Corporate staff transport in Dubai"),
      "### Employee Transfers Between Business Locations",
      "Businesses can enquire about employee journeys between offices, workplaces and other agreed business locations. Pickup points, destinations and additional stops should be shared in advance so the route can be reviewed before booking.",
      img("Employee transfers between business locations in Dubai"),
      "For executive appointments and other corporate transportation Dubai, our [Corporate Chauffeur Service](/services/corporate-chauffeur) offers a separate transportation option.",

      "## Flexible Staff Pickup and Drop-Off Services",
      "Employee transportation requirements can vary according to office timings, residential locations and passenger numbers. Companies can discuss planned pickup and drop-off arrangements, including multiple stops where suitable, before confirming the journey.",
      img("Flexible staff pickup and drop-off service in Dubai"),
      "### Multiple Pickup Locations and Destinations",
      "Businesses can share employee pickup points, office addresses and final destinations when requesting a quotation. Multiple-stop routes must be reviewed and confirmed according to the journey schedule, travel requirements and vehicle availability.",
      "### Employee Group Transportation Options",
      "Companies arranging group transportation can enquire about suitable chauffeur-driven vehicle options. The available arrangement depends on passenger numbers, vehicle capacity, journey requirements and confirmed availability.",
      img("Employee group transportation options in Dubai"),
      "Businesses specifically requiring an Employee Shuttle Service Dubai should confirm the availability and scope of that service before making a booking. This page describes chauffeur-driven transportation options and does not imply the operation of a large-scale shuttle or bus fleet.",

      "## Luxury Vehicles for Staff Transportation",
      "The suitable vehicle depends on passenger numbers, luggage requirements, journey duration and the type of travel involved. Apex Limo & Chauffeur Dubai can discuss available options according to each company's requirements.",
      img("Luxury vehicles for staff transportation in Dubai"),
      img("Chauffeur-driven luxury vehicle for employee travel in Dubai"),
      "### Mercedes-Benz V-Class for Group Travel",
      "The [Mercedes-Benz V-Class](/fleet/mercedes-v-class-v300-v250) may be considered for employee groups requiring a spacious vehicle for shared journeys. Its suitability should be assessed according to actual passenger capacity, luggage requirements and availability.",
      img("Mercedes-Benz V-Class for employee group travel in Dubai"),
      "### Executive Sedans and SUVs",
      "Executive sedans and premium SUVs may suit individual employees, smaller groups or specific business journeys. Companies should confirm the available model, passenger capacity and relevant features before finalizing their arrangements.",
      img("Executive sedans and SUVs for staff transportation in Dubai"),
      "For detailed vehicle information, [explore our fleet](/fleet) and review the available models before requesting a staff transportation quotation.",

      "## Why Choose Apex Limo & Chauffeur Dubai for Staff Transportation?",
      "Choosing suitable transportation arrangements helps businesses coordinate employee journeys around their operational schedules. Apex Limo & Chauffeur Dubai discusses each booking according to the company's travel requirements.",
      "When enquiring about Staff Transport Services Dubai, businesses can discuss:",
      [
        "- Chauffeur-driven vehicle options for employee journeys",
        "- Vehicle selection based on passenger requirements",
        "- Agreed pickup and drop-off locations",
        "- Planned journey schedules and route requirements",
        "- Vehicle availability and booking arrangements",
        "- Quotations based on requested transportation requirements",
      ].join("\n"),
      img("Why choose Apex Limo & Chauffeur Dubai for staff transportation"),
      img("Apex chauffeur ready for an employee pickup in Dubai"),
      "Companies seeking Company Staff Transport Dubai can share their requirements with the team to discuss a suitable arrangement.",

      "## Staff Transportation for Different Business Requirements",
      "Businesses may have different employee transportation requirements depending on workplace locations, working hours and team size.",
      [
        "- **Office Commuting and Employee Transfers:** Companies can enquire about transportation between agreed residential pickup points and office locations. Journey schedules and passenger requirements should be discussed before booking.",
        "- **Transportation Between Business Locations:** Businesses with employees travelling between offices or other work-related destinations can share their proposed routes and timing requirements. The team can review the journey and discuss suitable vehicle options.",
      ].join("\n"),

      "## How to Book Staff Transportation in Dubai",
      "### Step 1: Share Your Employee Transportation Requirements",
      "Provide your company name, contact details, expected passenger count, pickup locations, destination, travel dates and preferred timings.",
      "### Step 2: Discuss Vehicle and Route Options",
      "Discuss suitable vehicles, passenger capacity, luggage requirements, pickup arrangements and journey frequency with the booking team.",
      "### Step 3: Review Your Quotation",
      "Review the proposed vehicle, transportation schedule, quotation and booking terms before confirming.",
      "### Step 4: Confirm Your Booking",
      "Once the journey details, vehicle availability and agreed arrangements have been confirmed, finalize your booking with the team.",
      img("How to book staff transportation in Dubai in four steps"),

      "## Arrange Staff Transportation for Your Business",
      "Looking for staff transportation services Dubai? Contact Apex Limo & Chauffeur Dubai to share your employee transportation requirements and request a quotation.",
      "For other transportation needs, businesses can also consider our [Private Transportation](/services/private-transportation) and [Luxury Chauffeur](/services/luxury-chauffeur) services.",
    ]),
    faqs: [
      {
        question: en("Do you provide daily staff transportation in Dubai?"),
        answer: en(
          "Businesses can enquire about recurring employee journeys and scheduled office transportation. Availability depends on the requested route, passenger requirements and agreed schedule."
        ),
      },
      {
        question: en("Can businesses arrange recurring employee transportation?"),
        answer: en(
          "Yes, businesses can discuss recurring transportation requirements with the team. Journey frequency, pickup locations and vehicle arrangements must be reviewed and confirmed before booking."
        ),
      },
      {
        question: en("Which vehicles can be used for staff transportation?"),
        answer: en(
          "Vehicle options may include the Mercedes-Benz V-Class and other suitable executive vehicles, depending on actual availability and passenger requirements."
        ),
      },
      {
        question: en("Can staff transportation include multiple pickup locations?"),
        answer: en(
          "Multiple pickup locations can be discussed when requesting a quotation. The proposed route, additional stops and schedule must be confirmed before booking."
        ),
      },
      {
        question: en("Do you provide transportation for small corporate teams?"),
        answer: en(
          "Businesses can enquire about chauffeur-driven transportation for small employee groups. Suitable vehicles depend on passenger numbers and available capacity."
        ),
      },
      {
        question: en("Can employee pickup and drop-off timings be customized?"),
        answer: en(
          "Companies can share their preferred pickup and drop-off timings. Final arrangements depend on route requirements, availability and booking confirmation."
        ),
      },
      {
        question: en("How can a company get a staff transportation quotation?"),
        answer: en(
          "Share your company details, passenger count, pickup and drop-off locations, travel dates and preferred schedule to request a quotation."
        ),
      },
    ],
  },

  // ── Luxury Limousine ───────────────────────────────────────────────────
  {
    slug: "luxury-limousine-dubai",
    name: en("Luxury Limousine Service"),
    tags: en(["Private Limousine", "Rolls-Royce & Maybach", "Special Occasions"]),
    image: {
      src: "/images/fleet/rolls-royce-phantom/rolls-royce-phantom-1.webp",
      alt: en("Rolls-Royce Phantom luxury limousine with chauffeur in Dubai"),
    },
    tagline: en("Private, chauffeur-driven luxury travel"),
    heroSubtitle: en(
      "Experience private, chauffeur-driven luxury travel with Apex Limo & Chauffeur Dubai. Our Luxury Limousine Service Dubai is designed for individuals, couples, families and business travellers seeking a premium vehicle and a professionally arranged journey."
    ),
    shortDescription: en(
      "Private luxury limousine hire in Dubai with a professional chauffeur, for personal outings, special occasions and business appointments."
    ),
    ratingMetric: RATING_247,
    benefits: en([]),
    whyChoose: en([]),
    seo: {
      title: en("Luxury Limousine Service in Dubai | Apex Limo"),
      description: en(
        "Private luxury limousine hire in Dubai with a chauffeur: Rolls-Royce, Mercedes-Maybach, S-Class and more for business or special occasions. Request a quote."
      ),
      h1: en("Luxury Limousine Service in Dubai"),
      headings: { faq: en("Luxury Limousine FAQs") },
    },
    longDescription: en([
      "Whether you need transportation for a personal outing, a special occasion or an executive journey, you can discuss your preferred vehicle, pickup location, destination and service duration with our team.",
      "Share your travel requirements to explore suitable vehicle options and request a limousine quotation, subject to availability and booking confirmation.",
      img("Luxury limousine service in Dubai with professional chauffeur"),

      "## Private Luxury Limousine Hire in Dubai",
      "A private luxury limousine offers dedicated chauffeur-driven transportation for customers who prefer a premium vehicle for their journey. Apex Limo & Chauffeur Dubai can discuss suitable vehicle options according to your travel plans, passenger requirements and preferred service duration.",
      img("Private luxury limousine hire in Dubai"),
      "### Private Luxury Limousine Hire",
      "Customers looking for Luxury Limousine Hire Dubai can share their pickup location, destination, travel date and required service duration. Our team can discuss available vehicle options and provide a quotation based on the requested journey.",
      img("Luxury limousine hire Dubai"),
      "### Professional Chauffeur-Driven Journeys",
      "A chauffeur-driven limousine allows customers to travel in a dedicated vehicle with pickup and drop-off arrangements agreed in advance. Customers seeking a Private Limousine Service Dubai can share their itinerary and travel preferences so the booking requirements can be reviewed before confirmation.",
      img("Professional chauffeur-driven limousine journey in Dubai"),

      "## Private Limousine Services for Different Occasions",
      "A luxury limousine can be arranged for different personal and professional travel requirements. The suitable vehicle and booking duration depend on the occasion, passenger count and itinerary.",
      [
        "- **Personal outings:** Private chauffeur-driven journeys for shopping, dining and planned activities.",
        "- **Luxury city travel:** Transportation between selected destinations and attractions in Dubai.",
        "- **Hotel transportation:** Pre-arranged pickup and drop-off for hotel guests.",
        "- **Special occasions:** Premium transportation for celebrations and important personal events.",
        "- **Business appointments:** Chauffeur-driven travel for individual business travellers.",
      ].join("\n"),
      img("Private limousine services for different occasions in Dubai"),
      img("Limousine for personal outings and city travel in Dubai"),
      "For dedicated wedding transportation, event transportation or executive transportation, customers can enquire through our [Wedding Chauffeur](/services/wedding-chauffeur), [Event Transportation](/services/event-transportation) and [Corporate Chauffeur](/services/corporate-chauffeur) services.",

      "## Explore Our Luxury Limousine Fleet",
      "Choosing the right vehicle is an important part of a luxury limousine booking. Apex Limo & Chauffeur Dubai offers premium chauffeur-driven vehicle options, subject to actual fleet availability. Customers can discuss passenger capacity, luggage requirements and preferred features before confirming a reservation.",
      img("Luxury limousine fleet in Dubai"),
      "### Premium Chauffeur-Driven Vehicles",
      "Our luxury fleet may include the following models, subject to availability:",
      [
        "- **[Rolls-Royce Phantom](/fleet/rolls-royce-phantom):** A premium luxury sedan for an exclusive chauffeur-driven journey.",
        "- **[Rolls-Royce Cullinan](/fleet/rolls-royce-cullinan-mansory):** A luxury SUV for customers who prefer a spacious premium vehicle.",
        "- **[Mercedes-Benz S-Class](/fleet/mercedes-s-class):** An executive luxury sedan for private and business travel.",
        "- **[Mercedes-Benz V-Class](/fleet/mercedes-v-class-v300-v250):** A spacious vehicle option for families and small groups.",
        "- **[Mercedes-Maybach](/fleet/mercedes-maybach-s-class):** A premium option for an elevated travel experience.",
        "- **[Range Rover Autobiography](/fleet/range-rover-autobiography):** A luxury SUV for selected personal and business journeys.",
      ].join("\n"),
      "### Choose a Vehicle for Your Journey",
      "Your vehicle selection should reflect the purpose of your journey, number of passengers and luggage requirements. Customers looking for Limousine Car Hire Dubai or a Luxury Car with Driver Dubai can discuss available models, seating capacity and relevant vehicle features with our team before confirming their booking.",
      "Contact our team to confirm the actual model, passenger capacity, luggage space and booking requirements.",

      "## Private Limousine for Business Appointments",
      "Business travellers may prefer a Private Limousine Dubai for selected appointments and journeys between hotels, offices and meeting venues. A suitable vehicle can be discussed according to passenger requirements, itinerary and booking duration.",
      img("Private limousine for business appointments in Dubai"),
      "### Private Chauffeur Travel for Business Meetings",
      "Customers can enquire about a Chauffeur Limousine Dubai arrangement for business appointments and individual journeys. Share your planned pickup location, destination and preferred timing so the vehicle and booking arrangements can be reviewed.",
      "For dedicated corporate travel, executive arrangements or VIP transportation, customers can also consider our [Corporate Chauffeur](/services/corporate-chauffeur) and [VIP Transportation](/services/vip-transportation) services.",
      img("Chauffeur limousine for business meetings in Dubai"),

      "## Luxury Limousine for Special Occasions",
      "A luxury limousine can be a suitable transportation option for selected celebrations and personal occasions. Customers can discuss their event date, journey schedule, pickup arrangements and preferred vehicle when requesting a quotation.",
      "### Limousine for Celebrations and Weddings",
      "Customers can enquire about chauffeur-driven limousine transportation for birthdays, anniversaries and other celebrations. For dedicated wedding journeys and event-related arrangements, consider our Wedding Chauffeur and Event Transportation services.",
      "### Premium Private Journeys",
      "A VIP Limousine Dubai booking can be discussed for customers seeking a premium private journey. Vehicle selection and availability should be confirmed before booking.",
      img("Luxury limousine for special occasions in Dubai"),

      "## Benefits of Hiring a Private Limousine in Dubai",
      "A private limousine offers a dedicated vehicle and chauffeur for your planned journey. Depending on the selected vehicle and booking arrangement, customers can discuss:",
      [
        "- **Private travel:** A vehicle reserved for your confirmed journey.",
        "- **Vehicle selection:** Premium options based on passenger and luggage requirements.",
        "- **Planned pickups:** Pickup and drop-off arrangements agreed before travel.",
        "- **Journey flexibility:** The opportunity to discuss destinations and additional stops.",
        "- **Booking support:** Assistance with vehicle selection, quotations and reservation details.",
      ].join("\n"),
      img("Benefits of hiring a private limousine in Dubai"),
      "Final service inclusions depend on the selected vehicle and confirmed booking terms.",

      "## How to Book a Luxury Limousine in Dubai",
      "### Step 1: Share Your Journey Details",
      "Provide your pickup location, destination, travel date, preferred pickup time, passenger count and required service duration.",
      "### Step 2: Choose Your Preferred Limousine",
      "Discuss available vehicle models, seating capacity, luggage space and vehicle features with our booking team.",
      "### Step 3: Review the Quotation and Service Details",
      "Check the quoted price, journey arrangements, service inclusions and booking terms before proceeding.",
      "### Step 4: Confirm Your Reservation",
      "Once the vehicle and journey details have been agreed, confirm your reservation with the team. Keep your booking confirmation available for reference.",
      img("How to book a luxury limousine in Dubai in four steps"),

      "## Book Your Luxury Limousine in Dubai",
      "Looking for a luxury limousine service in Dubai? Contact Apex Limo & Chauffeur Dubai to discuss your preferred vehicle, journey details and booking requirements. Request a quotation today.",
    ]),
    faqs: [
      {
        question: en("What is included in a private limousine service in Dubai?"),
        answer: en(
          "The inclusions depend on the selected vehicle and confirmed booking. Review the chauffeur service, vehicle, journey duration and quotation details before reserving."
        ),
      },
      {
        question: en("How much does it cost to hire a luxury limousine in Dubai?"),
        answer: en(
          "The price depends on the vehicle model, booking duration, journey requirements and travel date. Contact Apex Limo & Chauffeur Dubai with your itinerary to request a quotation."
        ),
      },
      {
        question: en("Can I book a private limousine with a chauffeur?"),
        answer: en(
          "Yes, chauffeur-driven limousine arrangements can be discussed with our team. Vehicle availability, pickup details and journey requirements must be confirmed before booking."
        ),
      },
      {
        question: en("Which luxury limousine vehicles are available?"),
        answer: en(
          "Available options may include selected Rolls-Royce, Mercedes-Benz, Mercedes-Maybach and Range Rover models. Confirm the actual vehicle model and availability with our team."
        ),
      },
      {
        question: en("Can I hire a limousine for a full day?"),
        answer: en(
          "You can enquire about extended or full-day transportation arrangements. The available duration, vehicle and quotation depend on your requirements and booking confirmation."
        ),
      },
      {
        question: en("Can I hire a limousine for business appointments?"),
        answer: en(
          "Yes, you can enquire about private limousine transportation for business meetings and appointments. Share your itinerary and preferred schedule to discuss suitable options."
        ),
      },
      {
        question: en("Can I book a limousine for special occasions?"),
        answer: en(
          "Customers can enquire about limousine transportation for birthdays, anniversaries and other celebrations. Vehicle selection and availability should be confirmed before booking."
        ),
      },
      {
        question: en("How far in advance should I book a luxury limousine?"),
        answer: en(
          "Advance booking is recommended, particularly when requesting a specific vehicle or travel date. Contact our team to check availability for your preferred schedule."
        ),
      },
    ],
  },

  // ── Private Transportation ─────────────────────────────────────────────
  {
    slug: "private-transportation",
    name: en("Private Transportation"),
    tags: en(["Private Car Service", "City Travel", "Families & Visitors"]),
    image: {
      src: "/images/fleet/mercedes-s-class/mercedes-s-class-1.webp",
      alt: en("Mercedes-Benz S-Class for private chauffeur-driven transportation in Dubai"),
    },
    tagline: en("A dedicated vehicle for your journeys"),
    heroSubtitle: en(
      "Looking for convenient private transportation Dubai? Apex Limo & Chauffeur Dubai provides chauffeur-driven travel options for individuals, families and visitors who prefer a dedicated vehicle for their journeys."
    ),
    shortDescription: en(
      "Private chauffeur-driven transportation in Dubai for city outings, hotel and residential transfers, family travel and personal appointments."
    ),
    ratingMetric: RATING_247,
    benefits: en([]),
    whyChoose: en([]),
    seo: {
      title: en("Private Transportation Services in Dubai | Apex Limo"),
      description: en(
        "Private transportation in Dubai with a dedicated chauffeur for city travel, hotel transfers, family outings and appointments. Request a quote today."
      ),
      h1: en("Private Transportation Services in Dubai"),
      headings: { faq: en("Private Transportation FAQs") },
    },
    longDescription: en([
      "Whether you are planning a city outing, travelling between hotels and residential locations or arranging transportation for personal appointments, you can discuss your itinerary and preferred vehicle with our team.",
      "Share your pickup location, destination, passenger count and travel schedule to explore suitable transportation arrangements and request a quotation, subject to availability and booking confirmation.",
      img("Private transportation services in Dubai with a chauffeur"),

      "## Luxury Private Transportation Dubai",
      "Private Transport Service Dubai provides a dedicated chauffeur-driven vehicle for your planned journeys around Dubai. It can suit individuals, couples, families and visitors who prefer to arrange their travel according to their own itinerary. Vehicle selection, journey duration and pickup arrangements can be discussed before booking.",
      img("Luxury private transportation in Dubai"),
      "### Professional Chauffeurs and Personalized Travel",
      "A private chauffeur-driven journey allows you to arrange transportation around your preferred destinations and schedule. Share your travel timings, pickup location and vehicle requirements with our team so the proposed arrangements can be reviewed before confirmation.",
      "### Private Car Service for Individual Requirements",
      "A Private Car Service Dubai booking can suit individuals, couples, families and visitors who prefer dedicated transportation for their planned journeys. The vehicle should be selected according to passenger numbers, luggage requirements and the purpose of travel.",
      img("Private car service in Dubai for individual requirements"),

      "## Private Chauffeur Services for Personal Travel",
      "Personal travel can involve multiple destinations, appointments and different journey timings. A private chauffeur-driven vehicle allows customers to discuss their planned itinerary and arrange pickup and drop-off details in advance.",
      img("Private chauffeur service for personal travel in Dubai"),
      "### Daily Journeys and Personal Appointments",
      "Customers can enquire about private transportation for:",
      [
        "- Shopping trips and visits to retail destinations",
        "- Restaurant visits and planned outings",
        "- Personal and scheduled appointments",
        "- Journeys between residential and commercial locations",
        "- Multiple destinations within an agreed itinerary",
      ].join("\n"),
      "Share your preferred timings, pickup locations and destinations to discuss suitable vehicle and journey arrangements with our team. A Personal Chauffeur Dubai arrangement can be discussed according to your travel requirements and availability.",
      "### Private City Travel Around Dubai",
      "Explore Dubai through private chauffeur-driven journeys between your selected destinations. Customers can discuss transportation to locations such as [Downtown Dubai](/locations/downtown-dubai), [Dubai Marina](/locations/dubai-marina), [Palm Jumeirah](/locations/palm-jumeirah) and other agreed areas, depending on the requested itinerary and vehicle availability.",
      "Customers looking for Private Travel Services Dubai can share their itinerary to discuss suitable arrangements.",

      "## Private Transportation for Families and Visitors",
      "Visitors and families may need private transportation for sightseeing, shopping, dining and other planned activities around Dubai. Apex Limo & Chauffeur Dubai can discuss vehicle options and journey arrangements according to passenger numbers, luggage requirements and planned destinations.",
      "### Transportation for Hotel and Residential Guests",
      "Customers staying at hotels or residences can enquire about private pickups and drop-offs between agreed locations. Share your addresses, preferred timings and travel requirements when requesting a quotation.",
      "### Family and Tourist Transportation",
      "Families and visitors can discuss private transportation for sightseeing, shopping, dining and planned city journeys. Vehicle selection depends on passenger numbers, luggage requirements and the destinations included in the itinerary.",
      img("Private family and tourist transportation in Dubai"),

      "## Hotel and Residential Private Transportation",
      "Private transportation can be arranged between agreed hotel, residential and other destinations in Dubai. Customers can share their pickup and drop-off addresses, preferred travel times and passenger requirements when requesting a booking.",
      "### Airport Transfers",
      "For dedicated airport pickups and drop-offs, customers can explore our [Airport Transfers](/services/airport-transfers) service for information about airport-related transportation and booking arrangements.",
      "### Hotel and Residential Transportation",
      "Customers can request private transportation between hotels, residences, shopping destinations and other agreed locations. Share your exact pickup and drop-off addresses and preferred timings so the journey can be reviewed before booking.",
      img("Hotel and residential private transportation in Dubai"),

      "## Choose the Right Vehicle for Your Journey",
      "Choosing the right vehicle depends on passenger numbers, luggage requirements, journey purpose and preferred travel experience. Apex Limo & Chauffeur Dubai can discuss suitable vehicles from the available fleet according to your transportation needs.",
      img("Choosing the right vehicle for private transportation in Dubai"),
      "Depending on actual fleet availability, vehicle options may include:",
      [
        "- **Luxury sedans:** [Mercedes-Benz S-Class](/fleet/mercedes-s-class) and [BMW 7 Series](/fleet/bmw-7-series) for individual and executive journeys.",
        "- **Premium SUVs:** [Rolls-Royce Cullinan](/fleet/rolls-royce-cullinan-mansory) and [Range Rover Autobiography](/fleet/range-rover-autobiography) for customers who prefer a premium SUV.",
        "- **Executive luxury vehicles:** [Mercedes-Maybach](/fleet/mercedes-maybach-s-class) for selected private and business journeys.",
        "- **Spacious vehicles:** [Mercedes-Benz V-Class](/fleet/mercedes-v-class-v300-v250) for families and small groups.",
      ].join("\n"),
      "Before booking, confirm the actual vehicle model, passenger capacity, luggage space and availability with our team.",
      "[Explore our fleet](/fleet) to compare available vehicle options and discuss the most suitable vehicle for your journey.",

      "## Benefits of Booking Private Transportation in Dubai",
      "Booking private transportation gives customers the flexibility to arrange a dedicated vehicle for their planned journeys. Depending on the confirmed booking, benefits may include:",
      [
        "- **Private travel:** A dedicated vehicle for your journey.",
        "- **Convenient pickups:** Pickup and drop-off locations agreed in advance.",
        "- **Flexible itineraries:** The ability to discuss destinations and additional stops.",
        "- **Vehicle choice:** Options based on passenger numbers and luggage requirements.",
        "- **Chauffeur-driven journeys:** Transportation arranged with a dedicated chauffeur.",
        "- **Booking coordination:** Journey details and quotation confirmed before travel.",
      ].join("\n"),
      img("Benefits of booking private transportation in Dubai"),
      "Contact Apex Limo & Chauffeur Dubai to discuss your preferred vehicle, journey schedule and private transportation requirements.",

      "## How to Book Private Transportation in Dubai",
      "### Step 1: Share Your Journey Details",
      "Provide your pickup and drop-off locations, travel date, preferred timing, number of passengers, luggage requirements and expected journey duration.",
      "### Step 2: Select a Suitable Vehicle",
      "Discuss the available vehicle options and confirm passenger capacity, luggage space and preferred travel arrangements.",
      "### Step 3: Review Your Quotation",
      "Review the quoted price, journey details, service inclusions and any additional requirements before proceeding.",
      "### Step 4: Confirm Your Reservation",
      "Once the vehicle and journey arrangements have been agreed, confirm your booking with Apex Limo & Chauffeur Dubai. Keep your booking confirmation available for reference.",
      img("How to book private transportation in Dubai in four steps"),

      "## Arrange Your Private Transportation in Dubai",
      "Need private transportation in Dubai for personal journeys, family outings or city travel? Contact Apex Limo & Chauffeur Dubai to discuss your itinerary, explore available vehicles and request a quotation.",
    ]),
    faqs: [
      {
        question: en("What is private transportation in Dubai?"),
        answer: en(
          "Private transportation involves arranging a dedicated vehicle for personal or business journeys, with pickup and drop-off details agreed in advance."
        ),
      },
      {
        question: en("How can I book private transportation in Dubai?"),
        answer: en(
          "Share your travel date, pickup and drop-off locations, passenger count and vehicle preferences with Apex Limo & Chauffeur Dubai to request a quotation and confirm availability."
        ),
      },
      {
        question: en("Do you provide private chauffeur services in Dubai?"),
        answer: en(
          "Apex Limo & Chauffeur Dubai offers chauffeur-driven transportation arrangements. Contact our team to discuss available vehicles and your journey requirements."
        ),
      },
      {
        question: en("Which vehicles are available for private transportation?"),
        answer: en(
          "Depending on fleet availability, options may include Mercedes-Benz sedans, Mercedes-Benz V-Class, Rolls-Royce models, premium SUVs and other executive vehicles."
        ),
      },
      {
        question: en("Can I book a private driver Dubai for a full day?"),
        answer: en(
          "You can enquire about extended or full-day transportation arrangements. The available duration, vehicle and quotation should be confirmed before booking."
        ),
      },
      {
        question: en("Can I arrange multiple stops during my journey?"),
        answer: en(
          "Multiple stops can be discussed when requesting a quotation. Share your proposed itinerary so the route and additional arrangements can be reviewed before confirmation."
        ),
      },
      {
        question: en("Can I arrange private transportation for my family?"),
        answer: en(
          "Families can enquire about suitable private vehicles based on passenger numbers, luggage requirements and planned destinations."
        ),
      },
      {
        question: en("Is private transportation available for airport transfers?"),
        answer: en(
          "For dedicated airport pickup and drop-off arrangements, please visit our Airport Transfers service page or contact our team."
        ),
      },
      {
        question: en("How much does private transportation cost in Dubai?"),
        answer: en(
          "The price depends on the selected vehicle, journey distance, booking duration, travel date and service requirements. Contact our team with your itinerary to request a quotation."
        ),
      },
    ],
  },
];
