import { Grid } from "@mui/material";
import StatCard from "../components/StatCard";

export default function Home() {
  return (
    <Grid container spacing={2} padding={3}>
      <StatCard title="Top Goal Scorer" value="Player A (12)" />
      <StatCard title="Top Assists" value="Player B (9)" />
      <StatCard title="Best Passer" value="92% Accuracy" />
      <StatCard title="Best Dribbler" value="88%" />
      <StatCard title="Best Tackler" value="80%" />
    </Grid>
  );
}
