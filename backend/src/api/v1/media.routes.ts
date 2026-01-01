import { Router } from "express";
import { listMovies, getMovieStreamUrl } from "../../modules/media/media.service";
import { ApiError } from "../../modules/shared/http/errors";

const router = Router();

router.get("/movies", (_req, res) => {
  res.json({ movies: listMovies() });
});

router.get("/movies/:id/stream", (req, res) => {
  const streamUrl = getMovieStreamUrl(req.params.id);

  if (!streamUrl) {
    throw new ApiError(404, {
      code: "MOVIE_NOT_FOUND",
      message: "Movie not found"
    });
  }

  res.redirect(streamUrl);
});

export default router;
