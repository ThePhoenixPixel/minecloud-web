import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    Box,
    useTheme
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Task } from "../core/task";

type TaskAccordionProps = {
    task: Task;
};

export default function TaskAccordion({ task }: TaskAccordionProps) {
    const theme = useTheme(); // Zugriff auf das aktuelle Theme

    return (
        <Accordion
            sx={{
                bgcolor: theme.palette.background.paper,
                color: theme.palette.text.primary,
                transition: "background-color 0.3s, color 0.3s"
            }}
        >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: "bold" }}>
                    {task.name} ({task.software.name})
                </Typography>
            </AccordionSummary>

            <AccordionDetails>
                <Typography variant="body2">⚙️ Type: {task.software.softwareType}</Typography>
                <Typography variant="body2">🖥 RAM: {task.maxRam} MB</Typography>
                <Typography variant="body2">🔌 Port: {task.startPort}</Typography>
                <Typography variant="body2">🛑 Stop: {task.deleteOnStop ? "Ja" : "Nein"}</Typography>

                <Box mt={2}>
                    <Typography variant="subtitle1">📂 Templates:</Typography>
                    {task.templates.map((tpl: any, idx: number) => (
                        <Typography key={idx} variant="body2" sx={{ ml: 2 }}>
                            • {tpl.templatePrefix}/{tpl.name} (Prio {tpl.priority})
                        </Typography>
                    ))}
                </Box>
            </AccordionDetails>
        </Accordion>
    );
}
