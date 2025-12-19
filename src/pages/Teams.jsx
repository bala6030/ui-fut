import { Tabs, Tab, Box, Button, Grid } from "@mui/material";
import { useState } from "react";
import TeamCard from "../components/TeamCard";

const teams = ["Team A", "Team B", "Team C"];

export default function Teams() {
  const [active, setActive] = useState(0);

  return (
    <Box padding={3}>
      <Tabs value={active} onChange={(e, v) => setActive(v)}>
        {teams.map((t, i) => <Tab key={i} label={t} />)}
      </Tabs>

      <Grid container spacing={2} marginTop={2}>
        {[...Array(11)].map((_, i) => (
          <TeamCard key={i} name={`Player ${i + 1}`} />
        ))}
      </Grid>

      <Button variant="contained" sx={{ mt: 3 }}>
        Create New Team
      </Button>
    </Box>
  );
}
