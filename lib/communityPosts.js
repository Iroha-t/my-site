/**
 * デモ用「みんなの投稿」。実サービスでは API から取得する想定。
 * photoUrl はプレースホルダ画像。
 */
export const COMMUNITY_POSTS = [
  {
    id: "c-r1-1",
    recipeId: "r1",
    author: "あおい",
    rating: 4,
    failureStory: "火が強すぎて表面だけ焼けた。次は弱火でじっくり。",
    photoUrl: "https://picsum.photos/seed/mood-r1-a/640/480",
    at: "2026-04-28",
  },
  {
    id: "c-r1-2",
    recipeId: "r1",
    author: "けん",
    rating: 5,
    failureStory: "",
    photoUrl: "https://picsum.photos/seed/mood-r1-b/640/480",
    at: "2026-05-02",
  },
  {
    id: "c-r2-1",
    recipeId: "r2",
    author: "みか",
    rating: 3,
    failureStory: "醤油を垂らしすぎて真っ黒になった。写真は盛り直し後。",
    photoUrl: "https://picsum.photos/seed/mood-r2-a/640/480",
    at: "2026-05-01",
  },
  {
    id: "c-r3-1",
    recipeId: "r3",
    author: "そうた",
    rating: 4,
    failureStory: "卵が固まりすぎ。ケチャップ多めで誤魔化した。",
    photoUrl: "https://picsum.photos/seed/mood-r3-a/640/480",
    at: "2026-04-20",
  },
  {
    id: "c-r4-1",
    recipeId: "r4",
    author: "はる",
    rating: 2,
    failureStory: "レンジ瓦スパン。容器が小さかったのが原因かも。",
    photoUrl: "https://picsum.photos/seed/mood-r4-a/640/480",
    at: "2026-04-15",
  },
  {
    id: "c-r5-1",
    recipeId: "r5",
    author: "りょう",
    rating: 5,
    failureStory: "3時間煮た。翌日の方がうまかった。",
    photoUrl: "https://picsum.photos/seed/mood-r5-a/640/480",
    at: "2026-04-10",
  },
  {
    id: "c-r7-1",
    recipeId: "r7",
    author: "なつ",
    rating: 4,
    failureStory: "キムチだけだと辛すぎた。豆腐増量で中和。",
    photoUrl: "https://picsum.photos/seed/mood-r7-a/640/480",
    at: "2026-05-05",
  },
];

export function postsForRecipe(recipeId, userLogs) {
  const fromUsers = (userLogs ?? []).filter((p) => p.recipeId === recipeId);
  const fromSeed = COMMUNITY_POSTS.filter((p) => p.recipeId === recipeId);
  const merged = [...fromSeed, ...fromUsers];
  merged.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return merged;
}

export function averageRating(posts) {
  if (!posts.length) return null;
  const sum = posts.reduce((acc, p) => acc + (Number(p.rating) || 0), 0);
  return Math.round((sum / posts.length) * 10) / 10;
}
