interface SectionConfig<T> {
  items: T[];
  renderer: (item: T) => HTMLElement;
}

export class Section<T> {
  private config: SectionConfig<T>;
  private container: HTMLElement;

  constructor(config: SectionConfig<T>, containerSelector: string) {
    this.config = config;
    this.container = document.querySelector(
      containerSelector
    ) as HTMLElement;
  }

  public render(): void {
    this.config.items.forEach((item) => {
      const element = this.config.renderer(item);
      this.addItem(element);
    });
  }

  public addItem(element: HTMLElement): void {
    this.container.append(element);
  }
}
