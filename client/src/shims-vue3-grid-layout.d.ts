declare module 'vue3-grid-layout' {
  import { DefineComponent } from 'vue';

  export interface LayoutItem {
    x: number;
    y: number;
    w: number;
    h: number;
    i: string;
  }

  export const GridLayout: DefineComponent<any, any, any>;
  export const GridItem: DefineComponent<any, any, any>;
}
