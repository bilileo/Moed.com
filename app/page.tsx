"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaFacebookMessenger,
} from "react-icons/fa";

interface MenuVariant {
  name: string;
  description: string;
  price: string;
  image?: string;
}

interface MenuItem {
  id: number;
  name: string;
  image: string;
  description?: string;
  price?: string;
  variants?: MenuVariant[];
}

// Patrón checkerboard 90s con conic-gradient (se ve nítido en Safari y pantallas Retina)
const checkerPattern = (tileSize = 24): React.CSSProperties => ({
  backgroundColor: "#F4EFE3",
  backgroundImage:
    "repeating-conic-gradient(#153F23 0% 25%, #F4EFE3 0% 50%)",
  backgroundSize: `${tileSize}px ${tileSize}px`,
});

const MenuCard = ({ item }: { item: MenuItem }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const currentPrice = hasVariants ? item.variants![activeIdx].price : item.price;
  const currentDesc = hasVariants
    ? item.variants![activeIdx].description
    : item.description;
  const currentVariantName = hasVariants ? item.variants![activeIdx].name : null;
  const currentImage =
    hasVariants && item.variants![activeIdx].image
      ? item.variants![activeIdx].image!
      : item.image;

  const nextVariant = (e: React.MouseEvent) => {
    e.preventDefault();
    if (hasVariants) {
      setActiveIdx((prev) => (prev + 1) % item.variants!.length);
    }
  };

  const prevVariant = (e: React.MouseEvent) => {
    e.preventDefault();
    if (hasVariants) {
      setActiveIdx((prev) =>
        prev === 0 ? item.variants!.length - 1 : prev - 1
      );
    }
  };

  return (
    <article className="w-[72vw] max-w-[280px] md:max-w-none md:w-auto snap-center md:snap-align-none shrink-0 group flex flex-col bg-[#FAF7F0] border-[1.5px] border-[#153F23] rounded-2xl p-3 shadow-[3px_3px_0px_#153F23] transition-transform duration-300 hover:-translate-y-0.5">
      {/* Imagen del platillo */}
      <div className="aspect-[4/5] bg-[#EAE3D2] rounded-xl mb-4 overflow-hidden relative border border-[#153F23]/20">
        <Image
          key={currentImage}
          src={currentImage}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 280px, 33vw"
        />
        {currentPrice && (
          <span className="absolute bottom-3 right-3 bg-[#153F23] text-[#F4EFE3] font-semibold px-3 py-1 rounded-full text-xs tracking-wide border border-[#F4EFE3]/60">
            {currentPrice}
          </span>
        )}
      </div>

      {/* Nombre */}
      <h3
        className="text-xl font-bold text-[#153F23] tracking-tight mb-2 px-1"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {item.name}
      </h3>

      {/* Selector de variantes */}
      {hasVariants && (
        <div className="flex items-center justify-between bg-[#F4EFE3] border border-[#153F23]/30 rounded-full px-1 py-1 mb-3">
          <button
            type="button"
            onClick={prevVariant}
            aria-label="Variante anterior"
            className="p-1 rounded-full text-[#153F23] hover:bg-[#153F23] hover:text-[#F4EFE3] transition-colors"
          >
            <ChevronLeft size={15} />
          </button>
          <span className="text-[11px] font-semibold text-[#153F23] flex-1 text-center truncate px-2 uppercase tracking-wider">
            {currentVariantName}
          </span>
          <button
            type="button"
            onClick={nextVariant}
            aria-label="Siguiente variante"
            className="p-1 rounded-full text-[#153F23] hover:bg-[#153F23] hover:text-[#F4EFE3] transition-colors"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      )}

      {/* Descripción */}
      <p className="text-[#2B3A2E] text-sm leading-relaxed min-h-[64px] flex-grow px-1">
        {currentDesc}
      </p>

      {/* Puntos indicadores */}
      {hasVariants && item.variants!.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3 pt-2 border-t border-[#153F23]/10">
          {item.variants!.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Ver opción ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeIdx ? "w-5 bg-[#153F23]" : "w-1.5 bg-[#153F23]/25"
              }`}
            />
          ))}
        </div>
      )}
    </article>
  );
};

export default function Home() {
  const [menuCategory, setMenuCategory] = useState<"comida" | "bebidas">(
    "comida"
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("cat") === "bebidas") {
      setMenuCategory("bebidas");
      setTimeout(() => {
        const menuElement = document.getElementById("menu");
        if (menuElement) {
          menuElement.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    }
  }, []);

  const menuSnacks: MenuItem[] = [
    {
      id: 11,
      name: "Sandwich",
      image: "/n2.jpg",
      variants: [
        {
          name: "Jamón con Queso",
          description: "Con un toque de alfalfa que lo hace diferente.",
          price: "$90 MXN",
          image: "/n2.jpg",
        },
      ],
    },
    {
      id: 12,
      name: "Wraps",
      image: "/wrap.jpg",
      variants: [
        {
          name: "Relleno Clásico",
          description:
            "Tortilla integral (espinaca, integral, chipotle), pechuga, zanahoria, lechuga y tiras de maíz.",
          price: "$100 MXN",
          image: "/wrap2.jpg",
        },
        {
          name: "Relleno Caesar",
          description: "Una rica ensalada caesar en un wrap.",
          price: "$100 MXN",
          image: "/wrap1.jpg",
        },
      ],
    },
    {
      id: 4,
      name: "Croissant",
      image: "/i3.jpg",
      variants: [
        {
          name: "Relleno Clásico",
          description:
            "1 croissant, paleta de hielo (vainilla), porción de crema, Nutella y 1 topping.",
          price: "$85 MXN",
          image: "/i3.jpg",
        },
        {
          name: "Relleno Salado",
          description:
            "1 croissant, topping secreto (rajas de chile poblano 🤫), jamón ahumado, queso y lechuga.",
          price: "$85 MXN",
          image: "/i8.jpg",
        },
      ],
    },
    {
      id: 6,
      name: "Mini Pancakes",
      image: "/i2.jpg",
      variants: [
        {
          name: "Clásicos",
          description:
            "12 mini pancakes, fresas, plátano, 1 porción de crema, 1 topping y 1 jalea.",
          price: "$85 MXN",
          image: "/i7.jpg",
        },
        {
          name: "Nutella",
          description:
            "12 mini pancakes, fresas, porción de crema, Nutella y 3 toppings.",
          price: "$90 MXN",
          image: "/i1.jpg",
        },
        {
          name: "Nutella Banana",
          description:
            "12 mini pancakes, plátano, porción de crema, Nutella y 3 toppings.",
          price: "$90 MXN",
          image: "/i1.jpg",
        },
        {
          name: "Mini King",
          description:
            "15 mini pancakes, fresas, plátano, durazno (frutilla), 1 porción de crema, 3 toppings y 2 jaleas.",
          price: "$100 MXN",
          image: "/i1.jpg",
        },
      ],
    },
    /**{
      id: 5,
      name: "Pan de Muerto",
      image: "/pan_muerto.jpg",
      variants: [
        {
          name: "Relleno Clásico",
          description:
            "1 pan de muerto, fresas, 1 porción de crema y 1 topping (almendras).",
          price: "$85 MXN",
          image: "/pan_muerto.jpg",
        },
        {
          name: "Relleno Nutella",
          description:
            "1 pan de muerto, fresas, 1 porción de crema, Nutella y 2 toppings.",
          price: "$95 MXN",
          image: "/pan_muerto.jpg",
        },
      ],
    },**/
  ];

  const menuBebidas: MenuItem[] = [
    {
      id: 4,
      name: "Cherry Energy",
      description:
        "Una explosión vibrante que combina el dulzor misterioso de la cereza con un toque cítrico y burbujeante capaz de encender tu día. ¿Te atreves a probarla?",
      price: "$85 MXN",
      image: "/n1.jpg",
    },
    {
      id: 5,
      name: "Blue Bull",
      description:
        "Refrescancia eléctrica en su máxima expresión. Con su hipnótico degradado azul, esta bebida guarda un golpe de energía y frescura helada diseñada para recargarte al instante.",
      price: "$85 MXN",
      image: "/n3.jpg",
    },
    {
      id: 6,
      name: "Energy Moed",
      description:
        "La fórmula secreta de la casa. Oscura, intensa y misteriosa, está creada para quienes buscan llevar su energía al siguiente nivel con un sabor inigualable.",
      price: "$85 MXN",
      image: "/n4.jpg",
    },
    {
      id: 7,
      name: "Matcha Protein",
      description:
        "Delicioso matcha orgánico preparado con leche que contiene 26g de proteína con cold foam de matcha.",
      price: "$80 MXN",
      image: "/b3.jpg",
    },
    {
      id: 8,
      name: "Tropical MOED",
      description:
        "Smoothie de mango con plátano con decoración Dragon Fruit, endulzado con miel de agave.",
      price: "$75 MXN",
      image: "/b2.jpg",
    },
    {
      id: 9,
      name: "Fit Detox",
      description:
        "Jugo verde con apio, piña, naranja, nopal y espinaca, endulzado con miel de agave.",
      price: "$80 MXN",
      image: "/b1.jpg",
    },
    {
      id: 10,
      name: "Red Power",
      description:
        "Pruébalo y siente el poder fluir por tus venas. Anda, anímate a probarlo...",
      price: "$75 MXN",
      image: "/b4.jpg",
    },
  ];

  const activeMenu = menuCategory === "comida" ? menuSnacks : menuBebidas;

  return (
    <div className="min-h-screen bg-[#F4EFE3] text-[#153F23] font-sans selection:bg-[#153F23] selection:text-[#F4EFE3] overflow-x-hidden">
      {/* Cenefa superior minimalista estilo diner 90s */}
      <div
        className="w-full h-5 border-b-[1.5px] border-[#153F23]"
        style={checkerPattern(20)}
        aria-hidden="true"
      />

      {/* Navbar limpio */}
      <header className="sticky top-0 z-30 bg-[#F4EFE3]/95 backdrop-blur-sm border-b border-[#153F23]/15">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <a
            href="#"
            className="text-3xl md:text-4xl font-black tracking-tighter text-[#153F23] flex items-baseline gap-2"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span>MOED</span>
            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-[#153F23]/70">
              Snacks
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2B3A2E]">
            <a href="#menu" className="hover:text-[#153F23] transition-colors">
              Menú
            </a>
            <a
              href="#ubicacion"
              className="hover:text-[#153F23] transition-colors"
            >
              Ubicación
            </a>
          </div>

          <a
            href="https://wa.me/526863403935"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#153F23] text-[#F4EFE3] px-4 py-2 rounded-full text-xs md:text-sm font-semibold hover:bg-[#1F5430] transition-colors border border-[#153F23] shadow-[2px_2px_0px_#C47B2B]"
          >
            <FaWhatsapp size={16} />
            <span className="hidden sm:inline">686 340 3935</span>
            <span className="sm:hidden">Pedir</span>
          </a>
        </nav>
      </header>

      {/* Hero minimalista */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="inline-flex items-center gap-2 border-[1.5px] border-[#153F23] bg-[#FAF7F0] px-4 py-1 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase text-[#153F23]">
            <span className="w-2 h-2 rounded-full bg-[#C47B2B]" />
            a Team Yuli business
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            <span className="block text-5xl sm:text-6xl md:text-7xl font-black text-[#153F23] tracking-tight leading-[1.02]">
              Tus Antojos
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl italic font-normal text-[#C47B2B] mt-1">
              recién hechos
            </span>
          </h1>

          <p className="text-[#2B3A2E] text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
            Snacks, postres y bebidas frías preparadas al momento con el sabor y
            estilo de MOED.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 pt-1">
            <a
              href="https://wa.me/526863403935"
              target="_blank"
              rel="noreferrer"
              className="flex justify-center items-center gap-2 bg-[#153F23] text-[#F4EFE3] px-7 py-3.5 rounded-full text-sm md:text-base font-semibold border-[1.5px] border-[#153F23] shadow-[3px_3px_0px_#C47B2B] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#C47B2B] transition-all"
            >
              <FaWhatsapp size={18} />
              Haz tu pedido
            </a>
            <a
              href="#menu"
              className="flex justify-center items-center gap-2 bg-[#FAF7F0] text-[#153F23] px-7 py-3.5 rounded-full text-sm md:text-base font-semibold border-[1.5px] border-[#153F23] shadow-[3px_3px_0px_#153F23] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#153F23] transition-all"
            >
              Ver menú
            </a>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-[#2B3A2E]/80 font-medium pt-2">
            <CreditCard size={16} className="text-[#153F23]" />
            <span>Aceptamos tarjeta</span>
            <img
              src="/mercado_pago.png"
              alt="Mercado Pago"
              className="h-8 w-auto object-contain ml-1"
            />
          </div>
        </div>

        {/* Logo circular con fondo de cuadros 90s desplazado */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-60 h-60 md:w-[360px] md:h-[360px] flex-shrink-0">
            <div
              className="absolute inset-0 rounded-full translate-x-3 translate-y-3 border-[1.5px] border-[#153F23]"
              style={checkerPattern(28)}
              aria-hidden="true"
            />
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#153F23] bg-[#FAF7F0] flex items-center justify-center">
              <img
                src="/logo3.jpg"
                alt="MOED Snack"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menú */}
      <section
        id="menu"
        className="py-14 md:py-20 border-t-[1.5px] border-[#153F23]/20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="px-6 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="text-center md:text-left">
              <h2
                className="text-4xl md:text-5xl font-black text-[#153F23] tracking-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Nuestro Menú
              </h2>
              <p className="text-[#2B3A2E]/80 text-sm md:text-base mt-2">
                Desliza para explorar nuestros favoritos hechos al momento.
              </p>
            </div>

            {/* Toggle Comida / Bebidas */}
            <div className="flex justify-center md:justify-end">
              <div className="inline-flex bg-[#FAF7F0] p-1 rounded-full border-[1.5px] border-[#153F23] shadow-[3px_3px_0px_#153F23]">
                <button
                  type="button"
                  onClick={() => setMenuCategory("comida")}
                  className={`px-6 py-2 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-colors ${
                    menuCategory === "comida"
                      ? "bg-[#153F23] text-[#F4EFE3]"
                      : "text-[#153F23] hover:bg-[#EAE3D2]"
                  }`}
                >
                  🥐 Comida
                </button>
                <button
                  type="button"
                  onClick={() => setMenuCategory("bebidas")}
                  className={`px-6 py-2 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-colors ${
                    menuCategory === "bebidas"
                      ? "bg-[#153F23] text-[#F4EFE3]"
                      : "text-[#153F23] hover:bg-[#EAE3D2]"
                  }`}
                >
                  🧋 Bebidas
                </button>
              </div>
            </div>
          </div>

          {/* Carrusel en móvil / Grid 3 columnas en PC */}
          <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none gap-5 md:gap-8 px-6 pb-8 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {activeMenu.map((item) => (
              <MenuCard key={`${menuCategory}-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion" className="max-w-6xl mx-auto px-6 py-10 md:py-16">
        <div className="bg-[#FAF7F0] border-[1.5px] border-[#153F23] rounded-2xl p-6 md:p-10 shadow-[4px_4px_0px_#153F23] flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-1 text-center md:text-left space-y-4">
            <h2
              className="text-3xl md:text-4xl font-black text-[#153F23]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              ¿Dónde estamos?
            </h2>
            <p className="text-[#2B3A2E] text-sm md:text-base leading-relaxed max-w-md mx-auto md:mx-0">
              Pasa por tu antojo o ubícanos fácilmente abriendo la ruta directa
              en Google Maps.
            </p>
            <div className="pt-2 flex justify-center md:justify-start">
              <a
                href="https://maps.app.goo.gl/imzA4ngpBe5xkBiC9"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#153F23] text-[#F4EFE3] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#1F5430] transition-colors"
              >
                <MapPin size={17} />
                Abrir en Google Maps
              </a>
            </div>
          </div>

          <div className="flex-1 w-full h-[260px] md:h-[320px] rounded-xl overflow-hidden border-[1.5px] border-[#153F23] bg-[#EAE3D2]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d911.7148845267875!2d-115.00484793038352!3d32.57177142853233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d7a9001824e9ed%3A0xd7c065fa0573e41e!2sMoed!5e1!3m2!1ses!2smx!4v1792896311896!5m2!1ses!2smx"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación MOED"
            />
          </div>
        </div>
      </section>

      {/* Nota discreta para fiestas y eventos (sin robar protagonismo) */}
      <section className="max-w-6xl mx-auto px-6 pb-14 pt-2">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#EAE3D2]/70 border border-[#153F23]/30 rounded-xl px-5 py-4 overflow-hidden">
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold text-[#153F23]">
              ¿Nos quieres en tus fiestas?
            </p>
            <p className="text-xs text-[#2B3A2E]/85">
              También llevamos barra de snacks personalizada para tus eventos.
            </p>
          </div>
          <a
            href="https://wa.me/526863403935?text=Hola%20MOED%2C%20me%20interesa%20cotizar%20una%20barra%20de%20snacks%20para%20un%20evento"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#153F23] border border-[#153F23] bg-[#FAF7F0] px-4 py-2 rounded-full hover:bg-[#153F23] hover:text-[#F4EFE3] transition-colors shrink-0"
          >
            Cotizar evento
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Cenefa divisoria antes del footer */}
      <div
        className="w-full h-5 border-y-[1.5px] border-[#153F23]"
        style={checkerPattern(20)}
        aria-hidden="true"
      />

      {/* Footer */}
      <footer className="bg-[#153F23] text-[#F4EFE3] py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <div
              className="text-4xl font-black tracking-tighter mb-3"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              MOED
            </div>
            <p className="text-[#F4EFE3]/75 text-sm leading-relaxed max-w-xs">
              Snacks, postres y bebidas preparadas al momento con el sabor que
              te encanta.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold mb-4 uppercase tracking-[0.18em] text-xs text-[#F4EFE3]/80">
              Contacto
            </h4>
            <ul className="space-y-3 text-[#F4EFE3]/85 text-sm">
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone size={16} className="text-[#C47B2B]" />
                <span>686 340 3935</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <MapPin size={16} className="text-[#C47B2B]" />
                <a
                  href="https://maps.app.goo.gl/imzA4ngpBe5xkBiC9"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Ver ubicación en Maps
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold mb-4 uppercase tracking-[0.18em] text-xs text-[#F4EFE3]/80">
              Redes Sociales
            </h4>
            <div className="flex gap-3 justify-center md:justify-start">
              <a
                href="https://www.facebook.com/profile.php?id=61593586598972"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-[#F4EFE3]/30 flex items-center justify-center hover:bg-[#F4EFE3] hover:text-[#153F23] transition-colors"
              >
                <FaFacebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/moed.snack?obrf=cmY0NmxpZjhiOHNu"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#F4EFE3]/30 flex items-center justify-center hover:bg-[#F4EFE3] hover:text-[#153F23] transition-colors"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://wa.me/526863403935"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-[#F4EFE3]/30 flex items-center justify-center hover:bg-[#F4EFE3] hover:text-[#153F23] transition-colors"
              >
                <FaWhatsapp size={18} />
              </a>
              <a
                href="https://www.messenger.com/t/profile.php?id=61593983091507"
                target="_blank"
                rel="noreferrer"
                aria-label="Messenger"
                className="w-10 h-10 rounded-full border border-[#F4EFE3]/30 flex items-center justify-center hover:bg-[#F4EFE3] hover:text-[#153F23] transition-colors"
              >
                <FaFacebookMessenger size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-[#F4EFE3]/15 text-center text-[#F4EFE3]/60 text-xs tracking-wide">
          © {new Date().getFullYear()} MOED Snack Bar ·{" "}
          <a
            href="https://github.com/bilileo"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F4EFE3] transition-colors"
          >
            Made by bili ©
          </a>
        </div>
      </footer>
    </div>
  );
}