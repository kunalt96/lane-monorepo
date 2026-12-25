 import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Grid,
  GridItem,
  Modal,
  Navbar,
  Stack,
  ThemeProvider,
  themes,
  type ThemeName,
} from "@kuntiwar/lane-react";

// The theme this project was created with. Switch it live below, or set it here.
const initialTheme = "__THEME__" as ThemeName;

const heading = { margin: 0, fontSize: 28, fontWeight: 600, letterSpacing: -0.56, lineHeight: "34px" } as const;
const muted = { margin: 0, color: "var(--lane-color-on-surface-secondary)" } as const;

export default function App() {
  const [themeName, setThemeName] = useState<ThemeName>(initialTheme);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);

  return (
    <ThemeProvider theme={themeName}>
      <Navbar
        sticky
        brand="__APP_NAME__"
        items={[
          { label: "Overview", href: "#", active: true },
          { label: "Components", href: "#components" },
        ]}
        actions={
          <Button size="sm" variant="secondary" onClick={() => setDialogOpen(true)}>
            Open dialog
          </Button>
        }
      />

      <Container size="lg" style={{ paddingBlock: 40 }}>
        <Stack gap={8}>
          <Stack gap={2}>
            <h1 style={heading}>Welcome to Lane</h1>
            <p style={muted}>
              Edit <code>src/App.tsx</code> to start building. Everything below comes from{" "}
              <code>@kuntiwar/lane-react</code>.
            </p>
          </Stack>

          <Stack direction="row" gap={2} wrap align="center">
            <span style={muted}>Theme</span>
            {(Object.keys(themes) as ThemeName[]).map((name) => (
              <Button
                key={name}
                size="sm"
                variant={name === themeName ? "primary" : "secondary"}
                onClick={() => setThemeName(name)}
              >
                {name}
              </Button>
            ))}
          </Stack>

          <Grid id="components" columns={{ base: 1, md: 3 }}>
            <GridItem>
              <Card>
                <CardHeader title="Buttons" description="Four variants, three sizes." />
                <CardBody>
                  <Stack direction="row" gap={2} wrap>
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button loading>Saving</Button>
                  </Stack>
                </CardBody>
              </Card>
            </GridItem>
            <GridItem>
              <Card interactive as="button" onClick={() => setAlertOpen(true)}>
                <CardHeader title="Interactive card" description="Click to open an alert modal." />
                <CardFooter>Delete workspace…</CardFooter>
              </Card>
            </GridItem>
            <GridItem>
              <Card variant="subtle">
                <CardHeader title="Layout" description="Container, Stack and Grid." />
                <CardBody>
                  <p style={muted}>Responsive columns: 1 on mobile, 3 from the md breakpoint.</p>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>
        </Stack>
      </Container>

      <Modal
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Create workflow"
        description="Give your workflow a name. You can change it later."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setDialogOpen(false)}>Create workflow</Button>
          </>
        }
      >
        <p style={muted}>Modals trap focus, close on Escape and lock page scroll.</p>
      </Modal>

      <Modal
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        variant="alert"
        size="sm"
        title="Delete this workspace?"
        description="All workflows and run history will be removed. This cannot be undone."
        footer={
          <>
            <Button variant="secondary" onClick={() => setAlertOpen(false)}>
              Keep workspace
            </Button>
            <Button variant="danger" onClick={() => setAlertOpen(false)}>
              Delete workspace
            </Button>
          </>
        }
      />
    </ThemeProvider>
  );
}
