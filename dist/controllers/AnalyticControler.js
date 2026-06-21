import prisma from "../lib/prisma.js";
export const popularThread = async (req, res) => {
    const userId = req.user.id;
    const threads = await prisma.thread.findMany({
        where: { created_by: userId },
        include: {
            _count: {
                select: {
                    replies: true,
                    likes: true,
                },
            },
        },
    });
    const analytics = threads.map((thread) => ({
        ...thread,
        popularity: thread._count.likes + thread._count.replies,
        likeCount: thread._count.likes,
        replyCount: thread._count.replies,
    }));
    analytics.sort((a, b) => b.popularity - a.popularity);
    res.json(analytics);
};
export const countData = async (req, res) => {
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            _count: {
                select: {
                    threads: true,
                    followers: true,
                    followings: true,
                },
            },
        },
    });
    const countLikes = await prisma.thread.findMany({
        where: { created_by: userId },
        include: {
            _count: {
                select: {
                    likes: true,
                    replies: true,
                },
            },
        },
    });
    const totalLikes = countLikes.reduce((acc, thread) => acc + thread._count.likes, 0);
    const totalReply = countLikes.reduce((acc, likes) => acc + likes._count.replies, 0);
    res.json({
        threadCount: user?._count.threads,
        likeCount: totalLikes,
        followerCount: user?._count.followers,
        followingCount: user?._count.followings,
        replyCount: totalReply,
    });
};
//# sourceMappingURL=AnalyticControler.js.map