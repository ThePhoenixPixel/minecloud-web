import React, { useState } from "react";
import {
    Drawer, List, ListItemButton, ListItemIcon, ListItemText, IconButton, Collapse, Toolbar
} from "@mui/material";
import { Menu, ExpandLess, ExpandMore, Settings, Storage } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(true);
    const [openSystem, setOpenSystem] = useState(true);

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: open ? 240 : 60,
                flexShrink: 0,
                "& .MuiDrawer-paper": { width: open ? 240 : 60, transition: "0.3s" },
            }}
        >
            <Toolbar>
                <IconButton onClick={() => setOpen(!open)}>
                    <Menu />
                </IconButton>
            </Toolbar>
            <List>
                <ListItemButton onClick={() => setOpenSystem(!openSystem)}>
                    <ListItemIcon><Settings /></ListItemIcon>
                    {open && <ListItemText primary="System" />}
                    {open && (openSystem ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
                <Collapse in={openSystem && open} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        <ListItemButton sx={{ pl: 4 }} onClick={() => navigate("/tasks")}>
                            <ListItemIcon><Storage /></ListItemIcon>
                            {open && <ListItemText primary="Tasks" />}
                        </ListItemButton>
                    </List>
                </Collapse>
            </List>
        </Drawer>
    );
}
