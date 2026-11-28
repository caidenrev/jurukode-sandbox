import type * as React from "react";

interface TelephoneFrameAttributes
  extends React.DetailedHTMLProps<
    React.HTMLAttributes<HTMLElement>,
    HTMLElement
  > {
  mode?: "light" | "dark";
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "iphone-16-max": TelephoneFrameAttributes;
      "pixel-9-pro": TelephoneFrameAttributes;
      "ipad-air-13": TelephoneFrameAttributes;
      "android-tablet": TelephoneFrameAttributes;
    }
  }
}
