import type { ComponentType } from "react";
import Introduction from "./pages/Introduction";
import GettingStarted from "./pages/GettingStarted";
import Guidelines from "./pages/Guidelines";
import Themes from "./pages/Themes";
import ThemeCreator from "./pages/ThemeCreator";
import Tokens from "./pages/Tokens";
import ButtonPage from "./pages/ButtonPage";
import CardPage from "./pages/CardPage";
import ModalPage from "./pages/ModalPage";
import NavbarPage from "./pages/NavbarPage";
import ContainerPage from "./pages/ContainerPage";
import StackPage from "./pages/StackPage";
import GridPage from "./pages/GridPage";

export const ROUTES: Record<string, { component: ComponentType }> = {
  "/": { component: Introduction },
  "/getting-started": { component: GettingStarted },
  "/guidelines": { component: Guidelines },
  "/themes": { component: Themes },
  "/theme-creator": { component: ThemeCreator },
  "/tokens": { component: Tokens },
  "/components/button": { component: ButtonPage },
  "/components/card": { component: CardPage },
  "/components/modal": { component: ModalPage },
  "/components/navbar": { component: NavbarPage },
  "/components/container": { component: ContainerPage },
  "/components/stack": { component: StackPage },
  "/components/grid": { component: GridPage },
};
