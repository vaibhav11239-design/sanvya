"use client";

import { useState } from "react";

import {
  findMatch,
  type MatchmakingRequest,
} from "@/services/api/matchmaking.api";

export function useMatchmakingSearch() {
  const [loading, setLoading] = useState(false);

  async function search(data: MatchmakingRequest) {
    setLoading(true);

    try {
      return await findMatch(data);
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    search,
  };
}