declare module "three" {
  const three: object;
  export = three;
}

declare module "vanta/dist/vanta.net.min.js" {
  export default function net(options: {
    el: HTMLElement;
    THREE: object;
    mouseControls: boolean;
    touchControls: boolean;
    gyroControls: boolean;
    minHeight: number;
    minWidth: number;
    scale: number;
    scaleMobile: number;
    color: number;
    backgroundColor: number;
    backgroundAlpha: number;
    points: number;
    spacing: number;
    maxDistance: number;
  }): { destroy: () => void; resize: () => void };
}
