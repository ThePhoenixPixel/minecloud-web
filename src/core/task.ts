
import {Installer} from "./installer";
import {Template} from "./template";
import {Software} from "./software";

export class Task {
    name: string;
    split: string;
    groups: string[];
    deleteOnStop: boolean;
    staticService: boolean;
    software: Software;
    startPort: number;
    maxRam: number;
    nodes: string[];
    minServiceCount: number;
    maxServiceCount: number;
    defaultConnect: boolean;
    joinPermission: string;
    percentOfPlayersToCheckShouldAutoStopService: number;
    minNonFullService: number;
    autoStopTimeByUnusedServiceInSeconds: number;
    percentOfPlayersForNewServiceByInstance: number;
    installer: Installer;
    templates: Template[];

    constructor(
        name: string,
        split: string,
        groups: string[],
        deleteOnStop: boolean,
        staticService: boolean,
        software: Software,
        startPort: number,
        maxRam: number,
        nodes: string[],
        minServiceCount: number,
        maxServiceCount: number,
        defaultConnect: boolean,
        joinPermission: string,
        percentOfPlayersToCheckShouldAutoStopService: number,
        minNonFullService: number,
        autoStopTimeByUnusedServiceInSeconds: number,
        percentOfPlayersForNewServiceByInstance: number,
        installer: Installer,
        templates: Template[]
    ) {
        this.name                                           = name;
        this.split                                          = split;
        this.groups                                         = groups;
        this.deleteOnStop                                   = deleteOnStop;
        this.staticService                                  = staticService;
        this.software                                       = software;
        this.startPort                                      = startPort;
        this.maxRam                                         = maxRam;
        this.nodes                                          = nodes;
        this.minServiceCount                                = minServiceCount;
        this.maxServiceCount                                = maxServiceCount;
        this.defaultConnect                                 = defaultConnect;
        this.joinPermission                                 = joinPermission;
        this.percentOfPlayersToCheckShouldAutoStopService   = percentOfPlayersToCheckShouldAutoStopService;
        this.minNonFullService                              = minNonFullService;
        this.autoStopTimeByUnusedServiceInSeconds           = autoStopTimeByUnusedServiceInSeconds;
        this.percentOfPlayersForNewServiceByInstance        = percentOfPlayersForNewServiceByInstance;
        this.installer                                      = installer;
        this.templates                                      = templates;
    }



}


