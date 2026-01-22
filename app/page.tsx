import React from 'react';
import { HeroSection } from '@/components/ui/hero-section';
import { Gallery6 } from '@/components/blocks/gallery6';
import { Gallery4 } from '@/components/blocks/gallery4';
import { Logos3 } from '@/components/blocks/logos3';
import { TestimonialsSection } from '@/components/blocks/testimonials-with-marquee';
import { Footer7 } from '@/components/ui/footer-7';

const testimonials = [
  {
    author: {
      name: "Maria Silva",
      handle: "@mariasilva",
      avatar: "https://github.com/shadcn.png",
    },
    text: "Excelente atendimento e rapidez na liberação do crédito. Recomendo muito!",
  },
  {
    author: {
      name: "João Santos",
      handle: "@joaosantos",
      avatar: "https://github.com/shadcn.png",
    },
    text: "A equipe da Marazul foi muito atenciosa e esclareceu todas as minhas dúvidas.",
  },
  {
    author: {
      name: "Ana Oliveira",
      handle: "@anaoliveira",
      avatar: "https://github.com/shadcn.png",
    },
    text: "Consegui realizar meu sonho da casa própria graças ao consórcio da Marazul.",
  },
];

const logosData = {
  heading: "Parceiros que confiam em nosso trabalho",
  logos: [
    {
      id: "logo-1",
      description: "Astro",
      image: "https://www.shadcnblocks.com/images/block/logos/astro.svg",
      className: "h-7 w-auto",
    },
    {
      id: "logo-2",
      description: "Figma",
      image: "https://www.shadcnblocks.com/images/block/logos/figma.svg",
      className: "h-7 w-auto",
    },
    {
      id: "logo-3",
      description: "Next.js",
      image: "https://www.shadcnblocks.com/images/block/logos/nextjs.svg",
      className: "h-7 w-auto",
    },
    {
      id: "logo-4",
      description: "React",
      image: "https://www.shadcnblocks.com/images/block/logos/react.png",
      className: "h-7 w-auto",
    },
    {
      id: "logo-5",
      description: "shadcn/ui",
      image: "https://www.shadcnblocks.com/images/block/logos/shadcn-ui.svg",
      className: "h-7 w-auto",
    },
    {
      id: "logo-6",
      description: "Supabase",
      image: "https://www.shadcnblocks.com/images/block/logos/supabase.svg",
      className: "h-7 w-auto",
    },
    {
      id: "logo-7",
      description: "Tailwind CSS",
      image: "https://www.shadcnblocks.com/images/block/logos/tailwind.svg",
      className: "h-4 w-auto",
    },
    {
      id: "logo-8",
      description: "Vercel",
      image: "https://www.shadcnblocks.com/images/block/logos/vercel.svg",
      className: "h-7 w-auto",
    },
  ],
};

const differentialsData = {
  title: "Nossos Diferenciais",
  description: "Por que escolher a Marazul Promotora? Conheça as vantagens que nos tornam a melhor opção para você.",
  items: [
    {
      id: "diff-1",
      title: "Taxas Competitivas",
      description: "Oferecemos as melhores taxas do mercado para que você possa realizar seus sonhos sem pesar no bolso.",
      href: "#",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "diff-2",
      title: "Atendimento Personalizado",
      description: "Nossa equipe está pronta para entender suas necessidades e oferecer a melhor solução para o seu perfil.",
      href: "#",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop",
    },
    {
      id: "diff-3",
      title: "Agilidade na Aprovação",
      description: "Processos desburocratizados para que você tenha acesso ao seu crédito ou consórcio o mais rápido possível.",
      href: "#",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background w-full overflow-x-hidden">
      <HeroSection
        title={
          <span className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Soluções ideais <br />
            <span className="text-primary">para seu negócio</span>
          </span>
        }
        subtitle="" // User asked to remove the specific text. Passing empty string or undefined.
        callToAction={{
          text: "Seja nosso parceiro",
          href: "#parceiro",
        }}
        secondaryCallToAction={{
            text: "Fale Conosco",
            href: "#contato"
        }}
        backgroundImage="/imagemhero.jpg"
        contactInfo={{
            website: "marazulpromotora.com.br",
            phone: "(37) 99999-9999", // Placeholder based on region code for Canastra (MG) often 37, but user didn't specify.
            address: "Av. Principal, 1000 - Centro",
        }}
      />
      <Gallery6 heading="Nossos Serviços" demoUrl="#contato" />
      <Logos3 {...logosData} />
      <Gallery4 {...differentialsData} />
      <TestimonialsSection
        title="O que nossos clientes dizem"
        description="Confira os depoimentos de quem já confia na Marazul Promotora para realizar seus sonhos e projetos."
        testimonials={testimonials}
      />
      <Footer7 />
    </main>
  );
}
