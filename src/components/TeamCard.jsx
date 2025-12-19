import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function TeamCard({ name }) {
  return (
    <Grid item xs={6} md={3}>
      <Card>
        <CardContent>
          <Typography>{name}</Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}
