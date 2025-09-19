import { Task } from "../core/task";
import { Software } from "../core/software";
import { Template } from "../core/template";
import { Installer } from "../core/installer";

export function mapToTask(raw: any): Task {
    const software = new Software(raw.software.software_type, raw.software.name);

    const templates = (raw.templates || []).map(
        (t: any) =>
            new Template(
                t.template_prefix,
                t.name,
                t.priority,
                t.always_copy_to_static_services
            )
    );

    // Installer Enum-Mapping
    let installer: Installer;
    switch (raw.installer) {
        case "InstallAll":
            installer = Installer.InstallAll;
            break;
        case "InstallRandom":
            installer = Installer.InstallRandom;
            break;
        case "InstallRandomWithPriority":
            installer = Installer.InstallRandomWithPriority;
            break;
        default:
            throw new Error("Unbekannter Installer: " + raw.installer);
    }

    // Task-Objekt erstellen
    return new Task(
        raw.name,
        raw.split,
        raw.groups,
        raw.delete_on_stop,
        raw.static_service,
        software,
        raw.start_port,
        raw.max_ram,
        raw.nodes,
        raw.min_service_count,
        raw.max_service_count,
        raw.default_connect,
        raw.join_permission,
        raw.percent_of_players_to_check_should_auto_stop_the_service,
        raw.min_non_full_service,
        raw.auto_stop_time_by_unused_service_in_seconds,
        raw.percent_of_players_for_a_new_service_by_instance,
        installer,
        templates
    );
}

// API-Funktion
export async function getAllTasks(): Promise<Task[]> {
    const response = await fetch("http://192.168.178.22:6060/cloud/task/get_all");
    if (!response.ok) {
        throw new Error("API Request failed: " + response.status);
    }

    const data = await response.json();
    return data.map((item: any) => mapToTask(item));
}
