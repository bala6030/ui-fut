import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const getWeeklyLeaderboard = (week) =>
  api.get(`/rankings/week/${week}`);

export const finalizeMatch = (matchId, payload) =>
  api.post(`/matches/${matchId}/finalize`, payload);

export default api;
