import { Container, Grid, Section, Stack } from "@studio-cataplasma/ui";

export default function LayoutPrimitivesGallery() {
  return (
    <main className="bg-surface text-primary">
      <Section py="xl">
        <Container measure="content">
          <h1 className="text-heading-name text-primary">Section / Container / Stack / Grid</h1>
          <p className="text-body">
            Net-new layout primitives — no literal precedent in the source. Built only from
            token-based utilities already used elsewhere in the ported components.
          </p>
        </Container>
      </Section>
      <Section py="2xl" className="bg-nav">
        <Container measure="measure">
          <Stack gap="md">
            <div className="bg-surface p-sm text-primary">Stack item 1</div>
            <div className="bg-surface p-sm text-primary">Stack item 2</div>
            <div className="bg-surface p-sm text-primary">Stack item 3</div>
          </Stack>
        </Container>
      </Section>
      <Section py="3xl">
        <Container>
          <Grid cols={3} gap="sm">
            <div className="bg-subtle p-sm">Grid cell 1</div>
            <div className="bg-subtle p-sm">Grid cell 2</div>
            <div className="bg-subtle p-sm">Grid cell 3</div>
          </Grid>
        </Container>
      </Section>
    </main>
  );
}
