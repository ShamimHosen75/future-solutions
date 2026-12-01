import { insights } from "@/content/home";
import { posts } from "@/content/blog";
import { Button, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PostCard } from "@/components/page/post-card";

/** The three newest blog posts. */
export const Insights = () => {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <Section id="insights" tone="light" className="pt-4 sm:pt-8">
      <Container>
        <SectionHeading
          eyebrow={insights.eyebrow}
          title={insights.title}
          action={
            <Button href={insights.cta.href} variant="outline-light">
              {insights.cta.label}
            </Button>
          }
        />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </Section>
  );
};
