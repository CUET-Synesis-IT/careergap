import { Router } from "express";
import { prisma } from "../config/database";
import { env } from "../config/env";
import { AppError } from "../middleware/error.middleware";
import {
  DEMO_USER_EMAIL,
  PROTECTED_DEMO_EMAILS,
  seedDemoData,
} from "../services/demo-seed.service";

const router = Router();

router.post("/demo-reset", async (req, res, next) => {
  try {
    if (!env.DEMO_RESET_SECRET) {
      throw new AppError(
        "Demo reset is not configured.",
        503,
        "DEMO_RESET_NOT_CONFIGURED",
      );
    }

    const providedSecret = req.header("x-cron-secret");
    if (!providedSecret || providedSecret !== env.DEMO_RESET_SECRET) {
      throw new AppError("Unauthorized.", 401, "UNAUTHORIZED");
    }

    const protectedEmails = [
      ...PROTECTED_DEMO_EMAILS,
      ...(env.ADMIN_EMAIL ? [env.ADMIN_EMAIL.trim().toLowerCase()] : []),
    ];

    // Remove reviews authored by non-protected users first (Review.reviewer uses onDelete: Restrict)
    await prisma.review.deleteMany({
      where: {
        reviewer: {
          email: {
            notIn: protectedEmails,
          },
        },
      },
    });

    // Clear demo user's resumes (cascades analyses, review tasks, and reviews)
    await prisma.resume.deleteMany({
      where: {
        user: {
          email: DEMO_USER_EMAIL,
        },
      },
    });

    // Delete all non-demo users (cascades their resumes, analyses, review tasks)
    await prisma.user.deleteMany({
      where: {
        email: {
          notIn: protectedEmails,
        },
      },
    });

    const result = await seedDemoData(prisma);

    res.status(200).json({
      success: true,
      data: {
        resetAt: new Date().toISOString(),
        careersCount: result.careersCount,
        seededSampleAnalyses: result.seededSampleAnalyses,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
