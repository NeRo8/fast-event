import "./src/themes/unistyles";

import { registerRootComponent } from "expo";

import App from "./src/App";
import { registerBackgroundHandler } from "./src/services/firebase/messaging";

registerBackgroundHandler();

registerRootComponent(App);
