import { prisma } from "../config/db.js";

/**
 * Get all movies with optional filtering and pagination
 */
export const getAllMovies = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      genre,
      year,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build where clause for filtering
    const where = {};

    if (search) {
      where.title = {
        contains: search,
        mode: "insensitive",
      };
    }

    if (genre) {
      where.genres = {
        has: genre,
      };
    }

    if (year) {
      where.releaseYear = parseInt(year);
    }

    // Get movies with creator info
    const movies = await prisma.movie.findMany({
      where,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        watchlistItems: {
          select: {
            status: true,
            rating: true,
          },
        },
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
      skip,
      take: limitNum,
    });

    // Get total count for pagination
    const totalMovies = await prisma.movie.count({ where });
    const totalPages = Math.ceil(totalMovies / limitNum);

    res.status(200).json({
      movies,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalMovies,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching movies:", error);
    res.status(500).json({ message: "Error fetching movies" });
  }
};

/**
 * Get a single movie by ID
 */
export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await prisma.movie.findUnique({
      where: { id },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        watchlistItems: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    // Calculate average rating
    const ratings = movie.watchlistItems
      .filter((item) => item.rating !== null)
      .map((item) => item.rating);

    const averageRating =
      ratings.length > 0
        ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
        : null;

    res.status(200).json({
      ...movie,
      averageRating: averageRating ? Number(averageRating.toFixed(1)) : null,
      totalRatings: ratings.length,
    });
  } catch (error) {
    console.error("Error fetching movie:", error);
    res.status(500).json({ message: "Error fetching movie" });
  }
};

/**
 * Create a new movie
 */
export const createMovie = async (req, res) => {
  try {
    const { title, overview, releaseYear, genres, runtime, posterUrl } = req.body;

    // Check if movie with same title and year already exists
    const existingMovie = await prisma.movie.findFirst({
      where: {
        title: {
          equals: title,
          mode: "insensitive",
        },
        releaseYear,
      },
    });

    if (existingMovie) {
      return res.status(400).json({
        message: "A movie with this title and release year already exists",
      });
    }

    const movie = await prisma.movie.create({
      data: {
        title,
        overview,
        releaseYear,
        genres: genres || [],
        runtime,
        posterUrl,
        createdBy: req.user.id,
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.status(201).json({
      message: "Movie created successfully",
      movie,
    });
  } catch (error) {
    console.error("Error creating movie:", error);
    res.status(500).json({ message: "Error creating movie" });
  }
};

/**
 * Update a movie
 */
export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if movie exists
    const existingMovie = await prisma.movie.findUnique({
      where: { id },
    });

    if (!existingMovie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    // Check if user is the creator or admin (you can add role-based logic here)
    if (existingMovie.createdBy !== req.user.id) {
      return res.status(403).json({
        message: "You can only update movies you created",
      });
    }

    // If updating title and year, check for duplicates
    if (updateData.title || updateData.releaseYear) {
      const checkTitle = updateData.title || existingMovie.title;
      const checkYear = updateData.releaseYear || existingMovie.releaseYear;

      const duplicateMovie = await prisma.movie.findFirst({
        where: {
          title: {
            equals: checkTitle,
            mode: "insensitive",
          },
          releaseYear: checkYear,
          id: {
            not: id, // Exclude current movie
          },
        },
      });

      if (duplicateMovie) {
        return res.status(400).json({
          message: "A movie with this title and release year already exists",
        });
      }
    }

    const updatedMovie = await prisma.movie.update({
      where: { id },
      data: updateData,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    res.status(200).json({
      message: "Movie updated successfully",
      movie: updatedMovie,
    });
  } catch (error) {
    console.error("Error updating movie:", error);
    res.status(500).json({ message: "Error updating movie" });
  }
};

/**
 * Delete a movie
 */
export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if movie exists
    const existingMovie = await prisma.movie.findUnique({
      where: { id },
    });

    if (!existingMovie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    // Check if user is the creator or admin
    if (existingMovie.createdBy !== req.user.id) {
      return res.status(403).json({
        message: "You can only delete movies you created",
      });
    }

    // Delete the movie (cascade will handle watchlist items)
    await prisma.movie.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Movie deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting movie:", error);
    res.status(500).json({ message: "Error deleting movie" });
  }
};

/**
 * Get movies created by the current user
 */
export const getMyMovies = async (req, res) => {
  try {
    const movies = await prisma.movie.findMany({
      where: {
        createdBy: req.user.id,
      },
      include: {
        watchlistItems: {
          select: {
            status: true,
            rating: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json({ movies });
  } catch (error) {
    console.error("Error fetching user movies:", error);
    res.status(500).json({ message: "Error fetching your movies" });
  }
};