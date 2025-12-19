import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { Card, CardContent, Typography, Grid } from "@mui/material";

dayjs.extend(relativeTime);

export default function SquadBattles() {
  const gamesPlayed = 8;
  const totalGames = 12;
  const avgPoints = 2.3;

  const weekEnd = dayjs().endOf("week");
  const timeLeft = weekEnd.fromNow(true);

  return (
    <Grid container spacing={2} padding={3}>
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Progress</Typography>
            <Typography>
              {gamesPlayed} / {totalGames} Matches Played
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Average Points</Typography>
            <Typography variant="h4">{avgPoints}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Time Left</Typography>
            <Typography>{timeLeft}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
