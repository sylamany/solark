/* @refresh reload */
import { render } from "@solidjs/web"

import "./styles/globals.css"
import "./styles/site.css"
import App from "./App"

render(() => <App />, document.getElementById("root")!)
