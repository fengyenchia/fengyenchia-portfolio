import { cache } from "react";
import { db } from "./db";

// Share this lookup when the layout and page render in the same request.
export const getProfile = cache(async () =>
  db.profile.findFirstOrThrow({
    select: {
      name: true,
      description: true,
      imgSrc: true,
      motto: true,
    },
  }),
);
