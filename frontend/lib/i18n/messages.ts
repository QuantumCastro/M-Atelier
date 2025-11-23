import type { Locale } from "@/lib/shop";

export const supportedLocales: Locale[] = ["en", "es"];

export type MessageCatalog = {
  brand: { name: string; baseline: string };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    placeholderLabel: string;
    placeholderHint: string;
  };
  sections: {
    featured: string;
    arrivals: string;
    categories: string;
    searchTitle: string;
    assetGuide: string;
  };
  header: {
    quickCategories: {
      close: string;
      footwear: { title: string; description: string };
      tops: { title: string; description: string };
      bottoms: { title: string; description: string };
      accessories: { title: string; description: string };
    };
  };
  nav: {
    home: string;
    catalog: string;
    categories: string;
    search: string;
    cart: string;
    checkout: string;
  };
  filters: {
    title: string;
    family: string;
    color: string;
    size: string;
    sort: string;
    apply: string;
    clear: string;
    sortOptions: {
      featured: string;
      priceAsc: string;
      priceDesc: string;
      newest: string;
    };
  };
  catalog: {
    empty: string;
    emptyCategory: string;
    loadMore: string;
  };
  product: {
    add: string;
    added: string;
    color: string;
    size: string;
    quantity: string;
    details: string;
    care: string;
    description: string;
    related: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    continue: string;
    total: string;
    subtotal: string;
    shipping: string;
    taxes: string;
    checkout: string;
    remove: string;
  };
  checkout: {
    title: string;
    resume: string;
    confirm: string;
    confirmationTitle: string;
    thanks: string;
    continue: string;
  };
  form: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postal: string;
    phone: string;
    notes: string;
    required: string;
    emailInvalid: string;
  };
  search: {
    placeholder: string;
    empty: string;
    clear: string;
    backCatalog: string;
  };
  confirmations: {
    code: string;
  };
  theme: {
    label: string;
    light: string;
    dark: string;
    system: string;
  };
  locale: {
    label: string;
    en: string;
    es: string;
  };
  footer: {
    copy: string;
    privacy: string;
    terms: string;
    contact: string;
  };
  states: {
    error: string;
    loading: string;
  };
};

const messagesDictionary: Record<Locale, MessageCatalog> = {
  en: {
    brand: {
      name: "M-Atelier",
      baseline: "Coastal apparel & footwear with architectural silhouettes.",
    },
    hero: {
      eyebrow: "Clothing & Footwear",
      title: "Future-forward tailoring for warm cities.",
      body: "",
      primaryCta: "Shop featured looks",
      secondaryCta: "Browse catalog",
      placeholderLabel: "Reserved 360° container",
      placeholderHint: "Drop your interactive shoe here without touching layout",
    },
    sections: {
      featured: "Featured silhouettes",
      arrivals: "New arrivals",
      categories: "Shop by category",
      searchTitle: "Search or filter",
      assetGuide: "Asset readiness",
    },
    header: {
      quickCategories: {
        close: "Close categories panel",
        footwear: { title: "Footwear", description: "Oxfords, loafers and technical sneakers." },
        tops: { title: "Upperwear", description: "Blazers, shirts and modular vests." },
        bottoms: { title: "Bottoms", description: "Tailored trousers and relaxed sets." },
        accessories: { title: "Accessories", description: "Belts, small leather goods and care kits." },
      },
    },
    nav: {
      home: "Home",
      catalog: "Catalog",
      categories: "Categories",
      search: "Search",
      cart: "Cart",
      checkout: "Checkout",
    },
    filters: {
      title: "Filters",
      family: "Family",
      color: "Color",
      size: "Size",
      sort: "Sort",
      apply: "Apply filters",
      clear: "Reset",
      sortOptions: {
        featured: "Featured",
        priceAsc: "Lower price",
        priceDesc: "Higher price",
        newest: "Newest",
      },
    },
    catalog: {
      empty: "No products match this filter set.",
      emptyCategory: "We couldn't find items for {{category}} yet.",
      loadMore: "Load more",
    },
    product: {
      add: "Add to cart",
      added: "Added",
      color: "Color",
      size: "Size",
      quantity: "Quantity",
      details: "Details",
      care: "Care",
      description: "Description",
      related: "Related pieces",
    },
    cart: {
      title: "Shopping cart",
      emptyTitle: "Your cart is empty",
      emptyBody: "",
      continue: "Explore products",
      total: "Total",
      subtotal: "Subtotal",
      shipping: "Shipping estimate",
      taxes: "Taxes",
      checkout: "Continue to checkout",
      remove: "Remove",
    },
    checkout: {
      title: "Simulated checkout",
      resume: "Order summary",
      confirm: "Confirm demo order",
      confirmationTitle: "Order confirmed",
      thanks: "You will receive a simulated confirmation shortly.",
      continue: "Keep exploring",
    },
    form: {
      fullName: "Full name",
      email: "Email",
      address: "Address",
      city: "City",
      postal: "Postal code",
      phone: "Phone",
      notes: "Delivery notes (optional)",
      required: "This field is required",
      emailInvalid: "Enter a valid email",
    },
    search: {
      placeholder: "Search linen, sneaker, loafers¦",
      empty: "No matches found",
      clear: "Clear filters",
      backCatalog: "Back to catalog",
    },
    confirmations: {
      code: "Order #{{code}} created.",
    },
    theme: {
      label: "Theme",
      light: "Light",
      dark: "Dark",
      system: "Auto",
    },
    locale: {
      label: "Language",
      en: "English",
      es: "Español",
    },
    footer: {
      copy: "A© {{year}} Meridian Atelier· Static demo built for Vercel.",
      privacy: "Privacy",
      terms: "Terms",
      contact: "Contact",
    },
    states: {
      error: "Something went wrong. Try again later.",
      loading: "Loading data",
    },
  },
  es: {
    brand: {
      name: "M-Atelier",
      baseline: "Ropa y calzado costero con siluetas arquitectonicas.",
    },
    hero: {
      eyebrow: "Ropa y Zapatos",
      title: "Sastrería futurista para ciudades cálidas.",
      body: "",
      primaryCta: "Ver destacados",
      secondaryCta: "Abrir catalogo",
      placeholderLabel: "Contenedor reservado 360°",
      placeholderHint: "Inserta el zapato interactivo aquí sin tocar el layout",
    },
    sections: {
      featured: "Siluetas destacadas",
      arrivals: "Nuevas llegadas",
      categories: "Compra por categoría",
      searchTitle: "Busca o filtra",
      assetGuide: "Guía de assets",
    },
    header: {
      quickCategories: {
        close: "Cerrar panel de categorías",
        footwear: { title: "Zapatos", description: "Oxfords, loafers y sneakers técnicos." },
        tops: { title: "Prendas superiores", description: "Blazers, camisas y chalecos modulares." },
        bottoms: { title: "Prendas inferiores", description: "Pantalones sastreros y sets relajados." },
        accessories: { title: "Accesorios", description: "Cinturones, marroquinería y kits de cuidado." },
      },
    },
    nav: {
      home: "Inicio",
      catalog: "Catalogo",
      categories: "Categorías",
      search: "Busqueda",
      cart: "Carrito",
      checkout: "Checkout",
    },
    filters: {
      title: "Filtros",
      family: "Familia",
      color: "Color",
      size: "Talla",
      sort: "Orden",
      apply: "Aplicar filtros",
      clear: "Limpiar",
      sortOptions: {
        featured: "Destacados",
        priceAsc: "Menor precio",
        priceDesc: "Mayor precio",
        newest: "Novedades",
      },
    },
    catalog: {
      empty: "No hay productos que coincidan con estos filtros.",
      emptyCategory: "Aún no hay artículos para {{category}}.",
      loadMore: "Ver más",
    },
    product: {
      add: "Agregar al carrito",
      added: "Agregado",
      color: "Color",
      size: "Talla",
      quantity: "Cantidad",
      details: "Detalles",
      care: "Cuidados",
      description: "Descripción",
      related: "Piezas relacionadas",
    },
    cart: {
      title: "Carrito de compra",
      emptyTitle: "Tu carrito está vací­o",
      emptyBody: "",
      continue: "Explorar productos",
      total: "Total",
      subtotal: "Subtotal",
      shipping: "Envío estimado",
      taxes: "Impuestos",
      checkout: "Continuar al checkout",
      remove: "Eliminar",
    },
    checkout: {
      title: "Checkout simulado",
      resume: "Resumen de pedido",
      confirm: "Confirmar pedido demo",
      confirmationTitle: "Pedido confirmado",
      thanks: "No Recibirás una confirmación real (demo).",
      continue: "Seguir explorando",
    },
    form: {
      fullName: "Nombre completo",
      email: "Correo",
      address: "Dirección",
      city: "Ciudad",
      postal: "Código postal",
      phone: "Teléfono",
      notes: "Notas de entrega (opcional)",
      required: "Campo requerido",
      emailInvalid: "Ingresa un correo válido",
    },
    search: {
      placeholder: "Buscar lino, sneaker, mocassin",
      empty: "No encontramos coincidencias",
      clear: "Limpiar filtros",
      backCatalog: "Volver al catálogo",
    },
    confirmations: {
      code: "Pedido #{{code}} creado.",
    },
    theme: {
      label: "Tema",
      light: "Claro",
      dark: "Oscuro",
      system: "Automático",
    },
    locale: {
      label: "Idioma",
      en: "Inglés",
      es: "Español",
    },
    footer: {
      copy: "A© {{year}} Meridian Atelier· Demo estática pensada para Vercel.",
      privacy: "Privacidad",
      terms: "Términos",
      contact: "Contacto",
    },
    states: {
      error: "Algo salió mal. Intenta más tarde.",
      loading: "Cargando datos",
    },
  },
};

export const storefrontMessages = messagesDictionary;

export function isLocale(value: string): value is Locale {
  return (supportedLocales as string[]).includes(value);
}




