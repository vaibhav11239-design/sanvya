import { api } from "./axios";

export type MatchmakingRequest = {
  userId: string;
  nickname: string;
  gender: string;
  chatType: string;
};

export async function findMatch(data: MatchmakingRequest) {
  const response = await api.post("/matchmaking/find", data);
  return response.data;
}

export async function leaveQueue(userId: string) {
  await api.delete(`/matchmaking/leave/${userId}`);
}

export async function getQueueSize() {
  const response = await api.get("/matchmaking/queue-size");
  return response.data;
}