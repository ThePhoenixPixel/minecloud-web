import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import TaskAccordion from "../components/TaskAccordion";
import { getAllTasks } from "../api/taskApi";

export default function TaskPage() {
    const [tasks, setTasks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAllTasks()
            .then((tasks) => {
                console.log("Tasks from API:", tasks);
                setTasks(tasks);
            })
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box p={3}>
            <Typography variant="h4" gutterBottom>
                Services Übersicht
            </Typography>
            {tasks.map((task, index) => (
                <TaskAccordion key={index} task={task} />
            ))}
        </Box>
    );
}
