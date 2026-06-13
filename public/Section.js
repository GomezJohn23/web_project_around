export class Section {
    constructor(config, containerSelector) {
        this.config = config;
        this.container = document.querySelector(containerSelector);
    }
    render() {
        this.config.items.forEach((item) => {
            const element = this.config.renderer(item);
            this.addItem(element);
        });
    }
    addItem(element) {
        this.container.append(element);
    }
}
