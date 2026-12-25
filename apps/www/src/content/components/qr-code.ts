import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "dynamic", title: "Dynamic value", description: "The code updates as the value changes." },
    { slug: "sizes", title: "Sizes", description: "Size the code with a class such as size-16 or size-36." },
    { slug: "error-correction", title: "Error correction", description: "encoding.ecc trades density for resilience. Use H when an overlay covers the middle." },
  ],
  apiNotes: [
    "QrCode wraps Ark UI's QrCode and renders the Root, Frame and Pattern for you. It accepts every Ark UI Root prop.",
    "It is always black on white with a quiet zone, whatever the theme, because not every scanner reads inverted codes.",
  ],
  api: [
    {
      name: "QrCode",
      description: "An SVG QR code with an accessible label set to its value. Children are placed on top, e.g. a QrCodeOverlay.",
      props: [
        { name: "value", type: "string", description: "The content to encode (controlled)." },
        { name: "defaultValue", type: "string", description: "The initial content when uncontrolled." },
        { name: "onValueChange", type: "(details: { value: string }) => void", description: "Called when the value changes." },
        { name: "encoding", type: '{ ecc?: "L" | "M" | "Q" | "H"; boostEcc?: boolean; border?: number; ... }', default: '{ ecc: "L" }', description: "Encoding options for the code, most importantly the error correction level." },
        { name: "pixelSize", type: "number", description: "The size of each module in the SVG." },
        { name: "class", type: "string", default: '"size-32"', description: "Extra classes; set the size here." },
      ],
    },
    {
      name: "QrCodeOverlay",
      description: 'Centered over the code, hiding the modules under it, e.g. for a logo. Pair it with encoding={{ ecc: "H" }} and keep it under a fifth of the width.',
      props: [{ name: "class", type: "string", description: "Classes for the overlay, e.g. a white background and padding." }],
    },
  ],
} satisfies ComponentContent
