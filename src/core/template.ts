
export class Template {
    templatePrefix: string;
    name: string;
    priority: number; // u32 -> number
    alwaysCopyToStaticServices: boolean;

    constructor(
        templatePrefix: string,
        name: string,
        priority: number,
        alwaysCopyToStaticServices: boolean
    ) {
        this.templatePrefix = templatePrefix;
        this.name = name;
        this.priority = priority;
        this.alwaysCopyToStaticServices = alwaysCopyToStaticServices;
    }
}
