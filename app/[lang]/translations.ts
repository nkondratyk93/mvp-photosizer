export interface Translation {
  lang: string;
  htmlLang: string;
  headline: string;
  subtitle: string;
  cta: string;
  statsMarketplaces: string;
  statsPhotos: string;
  statsUploads: string;
  everythingYouNeed: string;
  features: { title: string; desc: string }[];
  howItWorks: string;
  steps: { title: string; desc: string }[];
  supportedMarketplaces: string;
  testimonial: string;
  testimonialAuthor: string;
  readyTitle: string;
  metaTitle: string;
  metaDescription: string;
}

export const translations: Record<string, Translation> = {
  es: {
    lang: 'es',
    htmlLang: 'es',
    headline: "Redimensiona una vez.\nPublica en todos lados.",
    subtitle: "Sube tus fotos de producto, elige los marketplaces y descarga imágenes con el tamaño perfecto.",
    cta: "Empezar a redimensionar →",
    statsMarketplaces: 'Marketplaces',
    statsPhotos: 'Fotos máx.',
    statsUploads: 'Subidas al servidor',
    everythingYouNeed: 'Todo lo que necesitas',
    features: [
      { title: '6+ Presets de marketplace', desc: 'Etsy, Amazon, Shopify, eBay, Walmart, Poshmark — dimensiones exactas en píxeles. Sin buscar tamaños.' },
      { title: 'Subida masiva', desc: 'Arrastra 20 fotos de producto a la vez. Todas redimensionadas para todas las plataformas simultáneamente.' },
      { title: 'Relleno inteligente', desc: '¿Plataforma cuadrada, foto rectangular? Relleno blanco, transparente o desenfoque extendido. El producto queda centrado.' },
      { title: 'Descargas organizadas', desc: 'Un zip, una carpeta por plataforma. Etsy/ Amazon/ Shopify/ — arrastra a cada herramienta de listado.' },
      { title: 'Privacidad primero', desc: 'Todo se procesa en tu navegador. Las fotos nunca salen de tu ordenador. Cero subidas al servidor.' },
      { title: 'Vista previa', desc: 'Mira cómo queda cada imagen en las dimensiones de cada plataforma antes de descargar.' },
    ],
    howItWorks: 'Cómo funciona',
    steps: [
      { title: 'Sube tus fotos', desc: 'Arrastra hasta 20 imágenes de producto de una vez.' },
      { title: 'Elige marketplaces', desc: 'Selecciona entre 6+ presets con dimensiones exactas.' },
      { title: 'Descarga el zip', desc: 'Carpetas organizadas — una por plataforma, listas para subir.' },
    ],
    supportedMarketplaces: 'Marketplaces compatibles',
    testimonial: '"Vendo en 4 plataformas. Antes tardaba 45 minutos redimensionando las mismas 10 fotos de cuatro formas distintas. PhotoSizer lo hace en un clic."',
    testimonialAuthor: '— Vendedor multiplataforma',
    readyTitle: '¿Listo para dejar de perder tiempo?',
    metaTitle: 'PhotoSizer — Redimensionador masivo de fotos de producto',
    metaDescription: 'Redimensionador masivo gratuito de fotos de producto para vendedores online. Sube una vez, obtén imágenes perfectas para Etsy, Amazon, Shopify, eBay y más.',
  },
  de: {
    lang: 'de',
    htmlLang: 'de',
    headline: "Einmal skalieren.\nÜberall listen.",
    subtitle: "Produktfotos hochladen, Marktplätze wählen, perfekt skalierte Bilder herunterladen.",
    cta: "Jetzt skalieren →",
    statsMarketplaces: 'Marktplätze',
    statsPhotos: 'Fotos max.',
    statsUploads: 'Server-Uploads',
    everythingYouNeed: 'Alles, was du brauchst',
    features: [
      { title: '6+ Marktplatz-Presets', desc: 'Etsy, Amazon, Shopify, eBay, Walmart, Poshmark — exakte Pixelmaße. Kein Googeln nach Größen.' },
      { title: 'Massen-Upload', desc: '20 Produktfotos auf einmal hochladen. Alle gleichzeitig für alle Plattformen skaliert.' },
      { title: 'Intelligente Füllung', desc: 'Quadratische Plattform, rechteckiges Foto? Weiße Füllung, transparent oder Weichzeichner. Produkt bleibt zentriert.' },
      { title: 'Sortierte Downloads', desc: 'Ein Zip, ein Ordner pro Plattform. Etsy/ Amazon/ Shopify/ — direkt in jedes Listing-Tool ziehen.' },
      { title: 'Datenschutz zuerst', desc: 'Alles wird im Browser verarbeitet. Fotos verlassen nie deinen Computer. Null Server-Uploads.' },
      { title: 'Vorschau vor Download', desc: 'Sieh dir jedes Bild in den Maßen jeder Plattform an, bevor du es herunterlädst.' },
    ],
    howItWorks: 'So funktioniert es',
    steps: [
      { title: 'Fotos hochladen', desc: 'Bis zu 20 Produktbilder auf einmal per Drag & Drop.' },
      { title: 'Marktplätze wählen', desc: 'Aus 6+ Presets mit exakten Maßen wählen.' },
      { title: 'Zip herunterladen', desc: 'Sortierte Ordner — einer pro Plattform, bereit zum Hochladen.' },
    ],
    supportedMarketplaces: 'Unterstützte Marktplätze',
    testimonial: '"Ich verkaufe auf 4 Plattformen. Früher habe ich 45 Minuten damit verbracht, dieselben 10 Fotos vier Mal unterschiedlich zu skalieren. PhotoSizer macht das mit einem Klick."',
    testimonialAuthor: '— Multi-Plattform-Verkäufer',
    readyTitle: 'Bereit, keine Zeit mehr zu verschwenden?',
    metaTitle: 'PhotoSizer — Massen-Produktfoto-Skalierer',
    metaDescription: 'Kostenloser Massen-Produktfoto-Skalierer für Online-Verkäufer. Einmal hochladen, perfekte Bilder für Etsy, Amazon, Shopify, eBay und mehr erhalten.',
  },
  fr: {
    lang: 'fr',
    htmlLang: 'fr',
    headline: "Redimensionnez une fois.\nPubliez partout.",
    subtitle: "Importez vos photos produit, choisissez les marketplaces, téléchargez des images aux dimensions parfaites.",
    cta: "Commencer →",
    statsMarketplaces: 'Marketplaces',
    statsPhotos: 'Photos max.',
    statsUploads: 'Uploads serveur',
    everythingYouNeed: 'Tout ce dont vous avez besoin',
    features: [
      { title: '6+ Presets marketplace', desc: 'Etsy, Amazon, Shopify, eBay, Walmart, Poshmark — dimensions exactes en pixels. Fini les recherches de tailles.' },
      { title: 'Import en masse', desc: 'Glissez 20 photos produit d\'un coup. Toutes redimensionnées pour toutes les plateformes simultanément.' },
      { title: 'Remplissage intelligent', desc: 'Plateforme carrée, photo rectangulaire ? Fond blanc, transparent ou flou étendu. Le produit reste centré.' },
      { title: 'Téléchargements organisés', desc: 'Un zip, un dossier par plateforme. Etsy/ Amazon/ Shopify/ — glissez dans chaque outil de listing.' },
      { title: 'Confidentialité avant tout', desc: 'Tout est traité dans votre navigateur. Vos photos ne quittent jamais votre ordinateur.' },
      { title: 'Aperçu avant téléchargement', desc: 'Visualisez chaque image aux dimensions de chaque plateforme avant de valider.' },
    ],
    howItWorks: 'Comment ça marche',
    steps: [
      { title: 'Importez vos photos', desc: 'Glissez-déposez jusqu\'à 20 images produit d\'un coup.' },
      { title: 'Choisissez les marketplaces', desc: 'Sélectionnez parmi 6+ presets aux dimensions exactes.' },
      { title: 'Téléchargez le zip', desc: 'Dossiers organisés — un par plateforme, prêts à utiliser.' },
    ],
    supportedMarketplaces: 'Marketplaces compatibles',
    testimonial: '"Je vends sur 4 plateformes. Avant, je passais 45 minutes à redimensionner les mêmes 10 photos de quatre façons différentes. PhotoSizer le fait en un clic."',
    testimonialAuthor: '— Vendeur multi-plateformes',
    readyTitle: 'Prêt à arrêter de perdre du temps ?',
    metaTitle: 'PhotoSizer — Redimensionnement en masse de photos produit',
    metaDescription: 'Redimensionneur gratuit de photos produit en masse pour les vendeurs en ligne. Importez une fois, obtenez des images parfaites pour Etsy, Amazon, Shopify, eBay et plus.',
  },
  pt: {
    lang: 'pt',
    htmlLang: 'pt',
    headline: "Redimensione uma vez.\nPublique em todo lugar.",
    subtitle: "Envie fotos de produtos, escolha os marketplaces e baixe imagens com o tamanho perfeito.",
    cta: "Começar a redimensionar →",
    statsMarketplaces: 'Marketplaces',
    statsPhotos: 'Fotos máx.',
    statsUploads: 'Uploads no servidor',
    everythingYouNeed: 'Tudo o que você precisa',
    features: [
      { title: '6+ Presets de marketplace', desc: 'Etsy, Amazon, Shopify, eBay, Walmart, Poshmark — dimensões exatas em pixels. Sem precisar pesquisar tamanhos.' },
      { title: 'Upload em massa', desc: 'Arraste 20 fotos de produto de uma vez. Todas redimensionadas para todas as plataformas simultaneamente.' },
      { title: 'Preenchimento inteligente', desc: 'Plataforma quadrada, foto retangular? Preenchimento branco, transparente ou desfoque estendido. O produto fica centralizado.' },
      { title: 'Downloads organizados', desc: 'Um zip, uma pasta por plataforma. Etsy/ Amazon/ Shopify/ — arraste para cada ferramenta de listagem.' },
      { title: 'Privacidade em primeiro lugar', desc: 'Tudo é processado no seu navegador. Suas fotos nunca saem do seu computador.' },
      { title: 'Pré-visualização', desc: 'Veja como cada imagem fica nas dimensões de cada plataforma antes de baixar.' },
    ],
    howItWorks: 'Como funciona',
    steps: [
      { title: 'Envie suas fotos', desc: 'Arraste até 20 imagens de produto de uma vez.' },
      { title: 'Escolha os marketplaces', desc: 'Selecione entre 6+ presets com dimensões exatas.' },
      { title: 'Baixe o zip', desc: 'Pastas organizadas — uma por plataforma, prontas para enviar.' },
    ],
    supportedMarketplaces: 'Marketplaces compatíveis',
    testimonial: '"Vendo em 4 plataformas. Antes, gastava 45 minutos redimensionando as mesmas 10 fotos de quatro formas diferentes. O PhotoSizer faz isso em um clique."',
    testimonialAuthor: '— Vendedor multiplataforma',
    readyTitle: 'Pronto para parar de perder tempo?',
    metaTitle: 'PhotoSizer — Redimensionador de fotos de produto em massa',
    metaDescription: 'Redimensionador gratuito de fotos de produto em massa para vendedores online. Envie uma vez, obtenha imagens perfeitas para Etsy, Amazon, Shopify, eBay e mais.',
  },
  ja: {
    lang: 'ja',
    htmlLang: 'ja',
    headline: "一度リサイズ。\nどこでも出品。",
    subtitle: "商品写真をアップロードし、マーケットプレイスを選択して、完璧なサイズの画像をダウンロード。",
    cta: "今すぐリサイズ →",
    statsMarketplaces: 'マーケットプレイス',
    statsPhotos: '写真上限',
    statsUploads: 'サーバーアップロード',
    everythingYouNeed: '必要なものはすべてここに',
    features: [
      { title: '6+マーケットプレイスプリセット', desc: 'Etsy、Amazon、Shopify、eBay、Walmart、Poshmark — 正確なピクセルサイズ。サイズを検索する必要なし。' },
      { title: '一括アップロード', desc: '商品写真を20枚まとめてドラッグ＆ドロップ。すべてのプラットフォーム向けに同時リサイズ。' },
      { title: 'スマートフィル', desc: '正方形のプラットフォームに長方形の写真？白埋め、透過、ぼかし拡張に対応。商品は常に中央配置。' },
      { title: '整理されたダウンロード', desc: '1つのzip、プラットフォームごとに1フォルダ。Etsy/ Amazon/ Shopify/ — そのまま各ツールにアップロード。' },
      { title: 'プライバシー最優先', desc: 'すべてブラウザ内で処理。写真がデバイスの外に出ることはありません。サーバーへのアップロードはゼロ。' },
      { title: 'ダウンロード前プレビュー', desc: '各プラットフォームのサイズでの見え方を、ダウンロード前に確認できます。' },
    ],
    howItWorks: '使い方',
    steps: [
      { title: '写真をアップロード', desc: '商品画像を最大20枚、一度にドラッグ＆ドロップ。' },
      { title: 'マーケットプレイスを選択', desc: '正確なサイズの6+プリセットから選択。' },
      { title: 'zipをダウンロード', desc: '整理されたフォルダ — プラットフォームごとに1つ、すぐにアップロード可能。' },
    ],
    supportedMarketplaces: '対応マーケットプレイス',
    testimonial: '「4つのプラットフォームで販売しています。以前は同じ10枚の写真を4通りにリサイズするのに45分かかっていました。PhotoSizerならワンクリックです。」',
    testimonialAuthor: '— マルチプラットフォーム販売者',
    readyTitle: '時間の無駄をやめる準備はできましたか？',
    metaTitle: 'PhotoSizer — 商品写真一括リサイズツール',
    metaDescription: 'ECセラー向け無料の商品写真一括リサイズツール。一度アップロードするだけで、Etsy、Amazon、Shopify、eBayなど各マーケットプレイスに最適な画像を取得。',
  },
};

export const supportedLangs = ['es', 'de', 'fr', 'pt', 'ja'] as const;
export type SupportedLang = typeof supportedLangs[number];
