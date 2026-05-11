"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="El Mesón"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="Sabores de Tradición"
      description="El Mesón te invita a disfrutar de una experiencia gastronómica inolvidable, fusionando lo mejor de nuestra cocina con un ambiente cálido y acogedor."
      buttons={[
        {
          text: "Reserva Ahora",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/black-wooden-table_417767-153.jpg?_wi=1"
      imageAlt="Ambiente del restaurante"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/pretty-indian-girl-black-saree-dress-posed-restaurant_627829-1955.jpg",
          alt: "Pretty indian girl in black saree dress posed at restaurant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/big-event-hall-interior-restaurant_114579-2078.jpg",
          alt: "Big event hall interior restaurant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-waitress-setting-table_23-2147830607.jpg",
          alt: "Young waitress setting table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-embracing-with-woman-restaurant_23-2148016783.jpg",
          alt: "Man embracing with woman in restaurant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-adults-enjoying-food_23-2149303535.jpg",
          alt: "Young adults enjoying food",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Tradición",
        },
        {
          type: "text",
          text: "Calidad",
        },
        {
          type: "text",
          text: "Sabor",
        },
        {
          type: "text",
          text: "Experiencia",
        },
        {
          type: "text",
          text: "Excelencia",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Nuestra Historia",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/cook-putting-boiled-egg-plate-with-salad_23-2148040234.jpg",
          alt: "Nuestro chef",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Productos Frescos",
          description: "Ingredientes de origen local garantizados.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/ribeye-steak-finely-cooked-cut-served-with-tartar-sauce_114579-2030.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/foie-gras-with-vegetable-salad_1203-9263.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/black-wooden-table_417767-153.jpg?_wi=2",
          imageAlt: "gourmet plate food restaurant",
        },
        {
          title: "Chef Ejecutivo",
          description: "Más de 20 años de experiencia culinaria.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/delicious-dish-with-quinoa-meat_181624-28743.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/front-view-cooked-squashes-designed-meal-inside-plate-grey-space_140725-83768.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/cook-putting-boiled-egg-plate-with-salad_23-2148040234.jpg",
          imageAlt: "gourmet plate food restaurant",
        },
        {
          title: "Ambiente Único",
          description: "Un espacio diseñado para tu confort.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/top-close-up-dessert-plate-garnished-with-strawberry-syrup-banana-kiwi-fruit-strawberry-slices_141793-2096.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/fruit-compote-mixed-fruit-compote-with-ice_140725-1140.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-women-eating-together_23-2149061571.jpg?_wi=1",
          imageAlt: "gourmet plate food restaurant",
        },
      ]}
      showStepNumbers={false}
      title="Por qué elegirnos"
      description="Calidad, sabor y pasión en cada plato que servimos."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="opacity"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Plato 1",
          price: "15€",
          variant: "Principal",
          imageSrc: "http://img.b2bpic.net/free-photo/duck-breast-steak_74190-5522.jpg",
        },
        {
          id: "2",
          name: "Plato 2",
          price: "12€",
          variant: "Entrante",
          imageSrc: "http://img.b2bpic.net/free-photo/greek-salad-with-vegetables-table_140725-355.jpg",
        },
        {
          id: "3",
          name: "Plato 3",
          price: "18€",
          variant: "Principal",
          imageSrc: "http://img.b2bpic.net/free-photo/salad-with-red-caviar-salmon-avocado_140725-6797.jpg",
        },
        {
          id: "4",
          name: "Plato 4",
          price: "14€",
          variant: "Entrante",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cooked-squashes-designed-meal-inside-plate-grey-surface_140725-89992.jpg",
        },
        {
          id: "5",
          name: "Plato 5",
          price: "9€",
          variant: "Postre",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-delicious-mini-tart-with-berries-plate_1262-20038.jpg",
        },
        {
          id: "6",
          name: "Plato 6",
          price: "6€",
          variant: "Bebida",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-freshly-squeezed-orange-juice-with-slice-orange-serving-table_141793-4002.jpg",
        },
      ]}
      title="Nuestra Carta"
      description="Platos cuidadosamente seleccionados."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ana M.",
          handle: "@ana",
          testimonial: "Excelente servicio y comida.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-women-eating-together_23-2149061571.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Luis R.",
          handle: "@luis",
          testimonial: "La mejor carne de la ciudad.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006709.jpg",
        },
        {
          id: "3",
          name: "Sofia P.",
          handle: "@sofia",
          testimonial: "Muy buen ambiente.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-celebrating-engagement_23-2149212184.jpg",
        },
        {
          id: "4",
          name: "Diego V.",
          handle: "@diego",
          testimonial: "Volveremos pronto.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-young-happy-people-communicating-while-having-lunch-together-dining-room_637285-3564.jpg",
        },
        {
          id: "5",
          name: "Elena C.",
          handle: "@elena",
          testimonial: "Calidad inigualable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-friends-shaking-hands_23-2148395404.jpg",
        },
      ]}
      showRating={true}
      title="Opiniones"
      description="Lo que dicen nuestros clientes."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "¿Necesito reservar?",
          content: "Es recomendable reservar mesa.",
        },
        {
          id: "2",
          title: "¿Tienen menú vegano?",
          content: "Sí, disponemos de opciones.",
        },
        {
          id: "3",
          title: "¿Aceptan tarjetas?",
          content: "Aceptamos todo tipo de pagos.",
        },
      ]}
      title="Preguntas Frecuentes"
      description="Todo lo que necesitas saber."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contacto"
      title="Reserva una Mesa"
      description="Contáctanos para tu próxima visita."
      buttons={[
        {
          text: "Reservar",
          href: "tel:123456789",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="El Mesón"
      copyrightText="© 2025 | El Mesón"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
