# portfolio-zen

Source for [danielphilipjohnson.com](https://danielphilipjohnson.com), my personal site and writing on frontend architecture, web performance and AI-assisted engineering.

Built as a calm, fast, accessible site that explains itself. It is also a working case study in how I build: server components by default, small client islands where interaction earns it, and content that stays readable by people and machines alike.

## Highlights

- **Next.js 15 App Router** with React 19, TypeScript and Tailwind CSS v4
- **MDX writing pipeline** for blog posts, notes and engineering pages, with generated sitemap and markdown versions of pages for AI agents and other machine readers
- **Design system in the repo**: Radix primitives, class-variance-authority variants, Storybook for component work
- **SEO and entity consistency**: structured data with schema-dts, canonical metadata, one consistent identity across site, LinkedIn and GitHub
- **Performance and accessibility as defaults**, not afterthoughts: semantic HTML, keyboard friendly components, minimal client JavaScript

## Start here

- Live site: https://danielphilipjohnson.com
- Writing: https://danielphilipjohnson.com/blog
- Three posts that sum up the direction:
  - [The Era of AI Won't Reward Better Prompts, It'll Reward Better Judgement](https://danielphilipjohnson.com/blog/the-era-of-ai-wont-reward-better-prompts-ill-reward-better-judgement)
  - [Pagination Is a Frontend System Design Problem](https://danielphilipjohnson.com/blog/pagination-is-a-frontend-system-design-problem)
  - [Secure AI System Design: LLM Prompt Injection](https://danielphilipjohnson.com/blog/secure-ai-system-design-llm-prompt-injection)

## Run it

```bash
npm install
npm run dev
```

Storybook for components:

```bash
npm run storybook
```

## About the author

Daniel Philip Johnson, senior frontend engineer moving into AI engineering, based in Truro, Cornwall, UK.
[GitHub profile](https://github.com/danielphilipjohnson) · [LinkedIn](https://www.linkedin.com/in/daniel-philip-johnson/)
