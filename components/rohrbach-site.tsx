'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  BedDouble,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Facebook,
  Fish,
  Flame,
  House,
  Landmark,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TentTree,
  Trees,
  UtensilsCrossed,
  Waves,
  X,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useState } from 'react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Accommodations', href: '#accommodations' },
  { label: 'Camping', href: '#camping' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const amenities = [
  {
    title: 'White Sand Beach',
    description: 'Enjoy crystal-clear waters and beautiful coastal scenery.',
    icon: Waves,
  },
  {
    title: 'Lighthouse & Observation Tower',
    description: 'Explore the lighthouse and observation tower right on the beach.',
    icon: Landmark,
  },
  {
    title: 'Camping Area',
    description: 'Experience an outdoor adventure close to nature.',
    icon: TentTree,
  },
  {
    title: 'Beachfront Dining & Grilling',
    description: 'Enjoy meals with family and friends by the shore.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Island Hopping',
    description: 'Explore nearby islands upon arrangement.',
    icon: Fish,
  },
  {
    title: 'Parking Area',
    description: 'Parking space for approximately 10–15 vehicles.',
    icon: Car,
  },
  {
    title: 'Convenience Store',
    description: 'Essential items available within the resort.',
    icon: ShoppingBag,
  },
  {
    title: 'Kiddie Pool',
    description: 'Small swimming pool with a depth of 2–3 feet for kids only.',
    icon: Baby,
  },
];

const accommodations = [
  {
    name: 'Stone House',
    tagline: 'Spacious Comfort by the Beach',
    description: 'Located right at the main beach area, perfect for families and large groups.',
    image: '/images/resort/bed_1.webp',
    features: ['Capacity: 15 persons', '1 Comfort Room', '2 Air-conditioned rooms', 'Outdoor dining area', 'Small kiddie pool'],
    price: 'From family stays',
    accent: 'from-[#164E63] to-[#0F766E]',
  },
  {
    name: 'Parola House',
    tagline: 'A Cozy Private Getaway',
    description: 'Located approximately 80 meters from the main beach area. Perfect for couples, small families, or small groups.',
    image: '/images/resort/outside_view1.webp',
    features: ['Capacity: 2–4 persons', '1 Comfort Room', '1 Air-conditioned room', 'Kitchen and dining area', 'Living room'],
    price: 'Private stay',
    accent: 'from-[#315C45] to-[#0F766E]',
  },
  {
    name: 'Villa',
    tagline: 'Your Own Private Beachfront Escape',
    description: 'Located right at the beachfront with its own separate beach area.',
    image: '/images/resort/outside_view2.webp',
    features: ['2 Comfort Rooms', '2 Air-conditioned rooms', '1 Non-air-conditioned room', 'Outdoor dining area', 'Sofa set'],
    price: 'Premium beachfront',
    accent: 'from-[#D6B477] to-[#164E63]',
    featured: true,
  },
];

const rateOptions = [
  { rooms: '1 Room Use + Whole House', price: '₱2,000', guests: '2 persons' },
  { rooms: '1 Room Use + Whole House', price: '₱4,000', guests: '5–8 persons' },
  { rooms: '2 Room Use + Whole House', price: '₱9,000', guests: 'Up to 20 persons' },
  { rooms: '3 Room Use + Whole House', price: '₱12,000', guests: 'Up to 25 persons' },
  { rooms: '5 Big Rooms + Whole House', price: '₱14,000', guests: 'Up to 30 persons' },
];

const campingOptions = [
  { title: 'Bring Your Own Tent', price: '₱500', detail: 'Good for 4 persons' },
  { title: 'Rent a Tent – 2 Pax', price: '₱300', detail: '3 tents available' },
  { title: 'Rent a Tent – 4 Pax', price: '₱500', detail: '7 tents available' },
];

const galleryImages = [
  { src: '/images/resort/drone_view3.webp', alt: 'Aerial view of Rohrbach’s beachfront, observation tower, and boats' },
  { src: '/images/resort/beach_view1.webp', alt: 'White sand beach and clear water at Rohrbach’s Beach Resort' },
  { src: '/images/resort/outside_view2.webp', alt: 'Resort house nestled among tropical trees' },
  { src: '/images/resort/dining_view1.webp', alt: 'Beachfront dining area at sunset' },
  { src: '/images/resort/camp_view1.webp', alt: 'Tent set up on the beach beneath the trees' },
  { src: '/images/resort/bed_1.webp', alt: 'King-size bed in a stone-walled guest room' },
  { src: '/images/resort/bed_2.webp', alt: 'Spacious air-conditioned bedroom with two beds' },
  { src: '/images/resort/bed_3.webp', alt: 'Guest bedroom with comfortable bedding' },
  { src: '/images/resort/bed_4.webp', alt: 'Bright guest room with a large bed' },
  { src: '/images/resort/bed_5.webp', alt: 'Bedroom with a view toward the coast' },
  { src: '/images/resort/bed_6.webp', alt: 'Comfortable bedroom at the resort' },
  { src: '/images/resort/bathroom_view1.webp', alt: 'Guest bathroom at Rohrbach’s Beach Resort' },
  { src: '/images/resort/living_room_view1.webp', alt: 'Spacious villa bedroom and sitting area' },
  { src: '/images/resort/kithcer_1.webp', alt: 'Guest kitchen with cooking and dining essentials' },
  { src: '/images/resort/dining_view2.webp', alt: 'Outdoor table set beside the beach' },
  { src: '/images/resort/food_view1.webp', alt: 'Food served at the resort' },
  { src: '/images/resort/boat_1.webp', alt: 'Boat available for island-hopping trips' },
  { src: '/images/resort/drone_view1.webp', alt: 'Aerial view of the white-sand beachfront and observation tower' },
  { src: '/images/resort/drone_view2.webp', alt: 'Island-hopping boat on clear blue water' },
  { src: '/images/resort/outside_view1.webp', alt: 'Stone steps leading to a tropical resort house' },
  { src: '/images/resort/banner_view1.webp', alt: 'Rohrbach’s Beach Resort sign among tropical greenery' },
];

const guestInfo = [
  'Pets are allowed.',
  'Additional person: ₱500 per person.',
  'No entrance fee when renting a house or staying overnight.',
  'No corkage fee.',
  'Guests may bring their own food.',
  'Children aged 12 and below are free of entrance fee.',
  'Grill available upon request.',
  'Soaps, shampoos, and toiletries are not provided.',
];

const accommodationInclusions = [
  'King-size beds and bed linen',
  'Towels',
  'Extra mattress if needed',
  'Fully equipped kitchen',
  'Gas stove',
  'Dishes and cutlery',
  'Large refrigerator',
  'Spacious rooms',
];

const sectionFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const phoneNumber = '09971966647';
const phoneDisplay = '0997 196 6647';
const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=Rohrbach%27s+Beach+Resort+Sitio+Opao+Brgy.+IV+Sipalay+City+Negros+Occidental';

const formatGuestMessage = (data: Record<string, string>) => {
  return [
    'Hello Rohrbach\'s Beach Resort team,',
    '',
    'I would like to inquire about a reservation. Here are my details:',
    `Guest Name: ${data.name}`,
    `Contact Number: ${data.phone}`,
    `Check-in Date: ${data.checkIn}`,
    `Check-out Date: ${data.checkOut}`,
    `Number of Guests: ${data.guests}`,
    `Preferred Accommodation: ${data.accommodation}`,
    `Additional Message: ${data.message || 'None'}`,
    '',
    'Please let me know availability and rates. Thank you!',
  ].join('\n');
};

export default function RohrbachSite() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    accommodation: 'Stone House',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Guest name is required.';
    if (!formData.phone.trim()) nextErrors.phone = 'Contact number is required.';
    if (!formData.checkIn) nextErrors.checkIn = 'Check-in date is required.';
    if (!formData.checkOut) nextErrors.checkOut = 'Check-out date is required.';
    if (!formData.guests.trim()) nextErrors.guests = 'Number of guests is required.';
    if (!formData.accommodation.trim()) nextErrors.accommodation = 'Preferred accommodation is required.';

    if (formData.checkIn && formData.checkOut && formData.checkIn > formData.checkOut) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const inquiry = formatGuestMessage(formData);
    const smsLink = `sms:${phoneNumber}?body=${encodeURIComponent(inquiry)}`;
    window.location.href = smsLink;
  };

  const openGallery = (index: number) => setGalleryIndex(index);
  const closeGallery = () => setGalleryIndex(null);
  const canGoPrev = galleryIndex !== null && galleryIndex > 0;
  const canGoNext = galleryIndex !== null && galleryIndex < galleryImages.length - 1;

  const goToPrev = () => {
    if (galleryIndex !== null && canGoPrev) setGalleryIndex(galleryIndex - 1);
  };

  const goToNext = () => {
    if (galleryIndex !== null && canGoNext) setGalleryIndex(galleryIndex + 1);
  };

  return (
    <main className="bg-cream text-slate-800">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B2F3A]/80 backdrop-blur-md">
        <div className="container-shell flex items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-3 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg font-bold text-gold">
              R
            </div>
            <div>
              <p className="font-serif text-xl leading-none text-white">Rohrbach&apos;s</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">Beach Resort</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-white/80 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#contact"
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-ocean"
            >
              Book Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex items-center justify-center rounded-full border border-white/20 p-2 text-white lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0B2F3A]/95 lg:hidden">
            <div className="container-shell flex flex-col gap-4 py-4 text-sm text-white/80">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gold px-4 py-3 font-semibold text-[#1B2F36]"
              >
                Book Now
              </a>
            </div>
          </div>
        )}
      </header>

      <section id="home" className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/resort/drone_view3.webp"
            alt="Rohrbach's Beach Resort exterior"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-hero-pattern" />
        </div>

        <div className="container-shell relative z-10 flex min-h-[720px] items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={sectionFade}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="max-w-2xl py-24 text-white"
          >
            <span className="eyebrow">Sipalay City, Negros Occidental</span>
            <h1 className="mt-6 text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-7xl">
            Welcome to Rohrbach&apos;s Beach Resort
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
            Escape the everyday at our charming beachside retreat in Sipalay City, Negros Occidental. Unwind by crystal-clear waters,
            share a meal by the shore, and make time for an island adventure.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#accommodations"
                className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-[#1B2F36] transition hover:bg-[#ebca77]"
              >
                Explore Accommodations
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/5 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Book Your Stay
              </a>
            </div>
            <div className="mt-10 flex items-center gap-2 text-sm text-white/75">
              <MapPin size={18} className="text-gold" />
              Sitio Opao, Sipalay City, Negros Occidental
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="py-20 sm:py-24">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={sectionFade}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal">About the resort</p>
            <h2 className="section-title">Your Tropical Escape Awaits</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Welcome to Rohrbach&apos;s Beach Resort! Escape the everyday and enjoy your time at our charming resort in Sipalay City,
              Negros Occidental. Whether you&apos;re planning a family vacation, barkada getaway, romantic escape, or outdoor adventure,
              we have the perfect place for you.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Relaxing beachfront atmosphere',
                'Beautiful tropical surroundings',
                'Family and group-friendly accommodations',
                'Memorable island experiences',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-[#D1E3E0] bg-white p-4 shadow-sm">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F3F0] text-teal">
                    <Sparkles size={18} />
                  </span>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={sectionFade}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[32px] shadow-soft"
          >
            <div className="relative h-[520px]">
              <Image src="/images/resort/beach_view1.webp" alt="White sand beachfront at Rohrbach's Beach Resort" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e2f35]/70 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="amenities" className="bg-[#F0F6F4] py-20 sm:py-24">
        <div className="container-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Amenities</p>
            <h2 className="mt-4 section-title">Everything You Need for a Perfect Beach Stay</h2>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <motion.div
                  key={amenity.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={sectionFade}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="rounded-[28px] border border-[#DDEAE6] bg-white p-6 shadow-sm"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7F5] text-teal">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-ocean">{amenity.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{amenity.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="accommodations" className="py-20 sm:py-24">
        <div className="container-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Accommodations</p>
            <h2 className="mt-4 section-title">Stay in Comfort, Close to the Shore</h2>
          </motion.div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {accommodations.map((stay, index) => (
              <motion.article
                key={stay.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={sectionFade}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`overflow-hidden rounded-[30px] border bg-white shadow-soft ${stay.featured ? 'border-[#D6B477]/50' : 'border-[#E4E7E6]'}`}
              >
                <div className={`relative h-64 bg-gradient-to-br ${stay.accent}`}>
                  <Image
                    src={stay.image}
                    alt={stay.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-ocean">
                    {stay.price}
                  </div>
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-ocean">{stay.name}</h3>
                    {stay.featured && <span className="rounded-full bg-[#F7EEDB] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#7C5F26]">Featured</span>}
                  </div>
                  <p className="mt-3 text-lg font-medium text-teal">{stay.tagline}</p>
                  <p className="mt-4 text-base leading-7 text-slate-600">{stay.description}</p>

                  <ul className="mt-6 space-y-3">
                    {stay.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-slate-700">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-gold" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ocean px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123d4d]"
                  >
                    Inquire Now <ArrowRight size={18} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F3EC] py-20 sm:py-24">
        <div className="container-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Accommodation Rates</p>
            <h2 className="mt-4 section-title">Simple, Flexible Pricing for Your Group</h2>
          </motion.div>

          <div className="mt-10 overflow-hidden rounded-[32px] border border-[#E7DCC7] bg-white shadow-soft">
            <div className="grid grid-cols-1 border-b border-[#F0EDE7] md:grid-cols-[2fr_1fr_1.2fr]">
              <div className="p-5 text-sm font-semibold uppercase tracking-[0.15em] text-ocean">Accommodation setup</div>
              <div className="p-5 text-sm font-semibold uppercase tracking-[0.15em] text-ocean">Price</div>
              <div className="p-5 text-sm font-semibold uppercase tracking-[0.15em] text-ocean">Capacity</div>
            </div>

            {rateOptions.map((item) => (
              <div key={`${item.rooms}-${item.price}`} className="grid grid-cols-1 border-b border-[#F0EDE7] md:grid-cols-[2fr_1fr_1.2fr]">
                <div className="p-5 text-base font-medium text-slate-700">{item.rooms}</div>
                <div className="p-5 text-lg font-bold text-ocean">{item.price}</div>
                <div className="p-5 text-base text-slate-700">{item.guests}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-[28px] border border-[#E7DCC7] bg-[#fffaf6] p-6 text-center md:flex-row md:text-left">
            <div>
              <p className="text-lg font-semibold text-ocean">Additional person: ₱500 per person.</p>
              <p className="mt-2 max-w-2xl text-slate-600">
                Contact the resort to confirm the best accommodation setup for your group and preferred dates.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 font-semibold text-[#1B2F36] transition hover:bg-[#e9c678]"
            >
              Reserve Your Stay
            </a>
          </div>
        </div>
      </section>

      <section id="camping" className="py-20 sm:py-24">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-1.1fr_0.9fr">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-[30px] shadow-soft"
          >
            <div className="relative h-[560px]">
              <Image src="/images/resort/camp_view1.webp" alt="Tent set up on the beach beneath the trees" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Camping</p>
            <h2 className="mt-4 section-title">Sleep Under the Stars</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Enjoy a relaxing outdoor experience surrounded by nature. Bring your own tent or rent one from the resort.
            </p>

            <div className="mt-8 grid gap-4">
              {campingOptions.map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-2xl border border-[#DDEAE6] bg-white p-5 shadow-sm">
                  <div>
                    <p className="text-lg font-semibold text-ocean">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#0F766E]">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="gallery" className="bg-[#EAF7F5] py-20 sm:py-24">
        <div className="container-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Gallery</p>
            <h2 className="mt-4 section-title">Moments from Our Tropical Escape</h2>
          </motion.div>

          <div className="mt-12 columns-1 gap-5 sm:columns-2 xl:columns-3">
            {galleryImages.map((image, index) => (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => openGallery(index)}
                aria-label={`View photo: ${image.alt}`}
                className="group relative mb-5 block w-full overflow-hidden rounded-[24px] shadow-soft"
              >
                <div className="relative h-[280px]">
                  <Image src={image.src} alt={image.alt} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b2f3a]/30 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Important guest information</p>
            <h2 className="mt-4 section-title">Helpful Reminders Before You Arrive</h2>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {guestInfo.map((item) => (
                <div key={item} className="rounded-2xl border border-[#DDEAE6] bg-white p-5 shadow-sm">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF7F5] text-teal">
                    <ShieldCheck size={18} />
                  </div>
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[30px] border border-[#DDEAE6] bg-[#17363d] p-7 text-white shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Accommodation inclusions</p>
              <ul className="mt-6 space-y-4">
                {accommodationInclusions.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-gold">
                      <House size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#0E2F39] py-20 text-white sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D6B477]">Contact & booking</p>
            <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Ready for Your Beach Getaway?</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Your tropical escape is just a call away! Contact us to inquire about availability, accommodation rates, and reservations.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D4B5B] text-gold">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-300">Carmela / Christoph</p>
                  <a href={`tel:${phoneNumber}`} className="mt-1 block text-xl font-semibold text-white">
                    {phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D4B5B] text-gold">
                  <MessageSquareText size={18} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-300">GCash</p>
                  <p className="mt-1 text-lg font-semibold text-white">Carmela Canete – 0906 746 3910</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D4B5B] text-gold">
                  <Clock3 size={18} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-300">Admin hours</p>
                  <p className="mt-1 text-lg font-semibold text-white">9:00 AM – 5:00 PM only</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={`tel:${phoneNumber}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-[#16353f] transition hover:bg-[#ebca77]">
                <Phone size={18} /> Call Now
              </a>
              <a href={`sms:${phoneNumber}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                <MessageSquareText size={18} /> Text Us
              </a>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                <Compass size={18} /> Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionFade}
            transition={{ duration: 0.45 }}
            className="rounded-[30px] bg-[#F7F5F1] p-6 text-slate-800 shadow-soft"
          >
            <h3 className="text-2xl font-bold text-ocean">Send an Inquiry</h3>
            <form className="mt-6 grid gap-5" noValidate onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Guest name</label>
                  <input id="name" name="name" type="text" value={formData.name} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.name)} />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">Contact number</label>
                  <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.phone)} />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkIn" className="mb-2 block text-sm font-medium text-slate-700">Check-in date</label>
                  <input id="checkIn" name="checkIn" type="date" value={formData.checkIn} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.checkIn)} />
                  {errors.checkIn && <p className="mt-1 text-sm text-red-500">{errors.checkIn}</p>}
                </div>

                <div>
                  <label htmlFor="checkOut" className="mb-2 block text-sm font-medium text-slate-700">Check-out date</label>
                  <input id="checkOut" name="checkOut" type="date" value={formData.checkOut} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.checkOut)} />
                  {errors.checkOut && <p className="mt-1 text-sm text-red-500">{errors.checkOut}</p>}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="guests" className="mb-2 block text-sm font-medium text-slate-700">Number of guests</label>
                  <input id="guests" name="guests" type="number" min="1" value={formData.guests} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.guests)} />
                  {errors.guests && <p className="mt-1 text-sm text-red-500">{errors.guests}</p>}
                </div>

                <div>
                  <label htmlFor="accommodation" className="mb-2 block text-sm font-medium text-slate-700">Preferred accommodation</label>
                  <select id="accommodation" name="accommodation" value={formData.accommodation} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.accommodation)}>
                    <option>Stone House</option>
                    <option>Parola House</option>
                    <option>Villa</option>
                  </select>
                  {errors.accommodation && <p className="mt-1 text-sm text-red-500">{errors.accommodation}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">Additional message</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} rows={4} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" />
              </div>

              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-ocean px-6 py-3 font-semibold text-white transition hover:bg-[#123d4d]">
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-[#FBF8F5] py-12">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.2fr_0.9fr_0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D5E0DD] bg-white text-lg font-bold text-ocean">
                R
              </div>
              <div>
                <p className="font-serif text-2xl text-ocean">Rohrbach&apos;s Beach Resort</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-slate-600">
              A warm and inviting beachfront retreat in Sipalay with tropical comfort, nature, and memorable island experiences.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">Quick links</p>
            <div className="mt-5 space-y-3 text-slate-600">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="block transition hover:text-ocean">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">Contact</p>
            <div className="mt-5 space-y-3 text-slate-600">
              <a href={`tel:${phoneNumber}`} className="block hover:text-ocean">{phoneDisplay}</a>
              <p>Sitio Opao, Brgy. IV, Sipalay City, Negros Occidental</p>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-ocean">
                <Facebook size={18} /> Facebook
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">Location</p>
            <div className="mt-5 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              <div className="relative h-40 w-full">
                <Image src="/images/resort/drone_view3.webp" alt="Aerial view of the resort coastline" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 25vw" />
              </div>
            </div>
          </div>
        </div>

        <div className="container-shell mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-5 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>© 2026 Rohrbach&apos;s Beach Resort. All rights reserved.</p>
          <nav aria-label="Legal navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <a href="/privacy-policy" className="transition hover:text-ocean">Privacy Policy</a>
            <a href="/terms-of-service" className="transition hover:text-ocean">Terms &amp; Refunds</a>
            <a href="/cookie-policy" className="transition hover:text-ocean">Cookie Policy</a>
          </nav>
        </div>
      </footer>

      {galleryIndex !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0c1d22]/90 p-4">
          <div className="relative w-full max-w-5xl rounded-[28px] border border-white/10 bg-[#0f2730] p-3 shadow-2xl">
            <button type="button" onClick={closeGallery} className="absolute right-4 top-4 z-10 rounded-full bg-black/40 p-2 text-white">
              <X size={18} />
            </button>

            <div className="relative h-[70vh] overflow-hidden rounded-[20px]">
              <Image src={galleryImages[galleryIndex].src} alt={galleryImages[galleryIndex].alt} fill className="object-contain" sizes="100vw" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 px-2 pb-2 text-white">
              <button type="button" onClick={goToPrev} disabled={!canGoPrev} className="rounded-full border border-white/20 bg-white/5 p-3 disabled:cursor-not-allowed disabled:opacity-40">
                <ChevronLeft size={18} />
              </button>
              <p className="text-sm text-slate-200">{galleryIndex + 1} / {galleryImages.length}</p>
              <button type="button" onClick={goToNext} disabled={!canGoNext} className="rounded-full border border-white/20 bg-white/5 p-3 disabled:cursor-not-allowed disabled:opacity-40">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
