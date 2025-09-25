const prisma = require('../config/database');
const { asyncHandler, NotFoundError, ValidationError } = require('../middleware/errorHandler');

// @desc    Get all posts
// @route   GET /api/community/posts
// @access  Public
const getPosts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, category, search } = req.query;
  const skip = (page - 1) * limit;
  const take = parseInt(limit);

  const where = {};
  if (category && category !== 'all') {
    where.category = category;
  }
  if (search) {
    where.content = { contains: search, mode: 'insensitive' };
  }

  const posts = await prisma.post.findMany({
    where,
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
          specialties: true
        }
      },
      postLikes: {
        select: {
          userId: true
        }
      },
      postComments: {
        select: {
          id: true
        }
      }
    },
    orderBy: { createdAt: 'desc' },
    skip,
    take
  });

  const total = await prisma.post.count({ where });

  // Transform posts to include like status for authenticated users
  const transformedPosts = posts.map(post => {
    const isLiked = req.user ? 
      post.postLikes.some(like => like.userId === req.user.id) : false;

    return {
      id: post.id,
      author: {
        id: post.author.id,
        name: post.author.name,
        avatar: post.author.avatar,
        specialties: post.author.specialties
      },
      content: post.content,
      images: post.images,
      category: post.category,
      timestamp: post.createdAt,
      likes: post.likes,
      comments: post.comments,
      liked: isLiked,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt
    };
  });

  res.json({
    success: true,
    data: {
      posts: transformedPosts,
      pagination: {
        page: parseInt(page),
        limit: take,
        total,
        totalPages: Math.ceil(total / take)
      }
    }
  });
});

// @desc    Get single post
// @route   GET /api/community/posts/:id
// @access  Public
const getPost = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
          specialties: true
        }
      },
      postLikes: {
        select: {
          userId: true
        }
      },
      postComments: {
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true
            }
          },
          commentLikes: {
            select: {
              userId: true
            }
          }
        },
        orderBy: { createdAt: 'asc' }
      }
    }
  });

  if (!post) {
    throw new NotFoundError('Post not found');
  }

  const isLiked = req.user ? 
    post.postLikes.some(like => like.userId === req.user.id) : false;

  const transformedComments = post.postComments.map(comment => {
    const isCommentLiked = req.user ? 
      comment.commentLikes.some(like => like.userId === req.user.id) : false;

    return {
      id: comment.id,
      postId: comment.postId,
      author: comment.author,
      content: comment.content,
      parentId: comment.parentId,
      likes: comment.likes,
      liked: isCommentLiked,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt
    };
  });

  const transformedPost = {
    id: post.id,
    author: post.author,
    content: post.content,
    images: post.images,
    category: post.category,
    timestamp: post.createdAt,
    likes: post.likes,
    comments: post.comments,
    liked: isLiked,
    commentsList: transformedComments,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt
  };

  res.json({
    success: true,
    data: transformedPost
  });
});

// @desc    Create post
// @route   POST /api/community/posts
// @access  Private
const createPost = asyncHandler(async (req, res) => {
  const { content, images = [], category } = req.body;
  const authorId = req.user.id;

  const post = await prisma.post.create({
    data: {
      content,
      images,
      category,
      authorId
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
          specialties: true
        }
      }
    }
  });

  const transformedPost = {
    id: post.id,
    author: post.author,
    content: post.content,
    images: post.images,
    category: post.category,
    timestamp: post.createdAt,
    likes: 0,
    comments: 0,
    liked: false,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt
  };

  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: transformedPost
  });
});

// @desc    Like/Unlike post
// @route   POST /api/community/posts/:id/like
// @access  Private
const togglePostLike = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if post exists
  const post = await prisma.post.findUnique({
    where: { id }
  });

  if (!post) {
    throw new NotFoundError('Post not found');
  }

  // Check if already liked
  const existingLike = await prisma.like.findFirst({
    where: {
      userId,
      postId: id
    }
  });

  if (existingLike) {
    // Unlike
    await prisma.like.delete({
      where: { id: existingLike.id }
    });

    // Decrement like count
    await prisma.post.update({
      where: { id },
      data: { likes: { decrement: 1 } }
    });

    res.json({
      success: true,
      message: 'Post unliked',
      data: { liked: false }
    });
  } else {
    // Like
    await prisma.like.create({
      data: {
        userId,
        postId: id
      }
    });

    // Increment like count
    await prisma.post.update({
      where: { id },
      data: { likes: { increment: 1 } }
    });

    res.json({
      success: true,
      message: 'Post liked',
      data: { liked: true }
    });
  }
});

// @desc    Add comment to post
// @route   POST /api/community/posts/:id/comments
// @access  Private
const addComment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { content, parentId } = req.body;
  const authorId = req.user.id;

  // Check if post exists
  const post = await prisma.post.findUnique({
    where: { id }
  });

  if (!post) {
    throw new NotFoundError('Post not found');
  }

  const comment = await prisma.comment.create({
    data: {
      content,
      parentId,
      postId: id,
      authorId
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true
        }
      }
    }
  });

  // Increment comment count
  await prisma.post.update({
    where: { id },
    data: { comments: { increment: 1 } }
  });

  const transformedComment = {
    id: comment.id,
    postId: comment.postId,
    author: comment.author,
    content: comment.content,
    parentId: comment.parentId,
    likes: 0,
    liked: false,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt
  };

  res.status(201).json({
    success: true,
    message: 'Comment added successfully',
    data: transformedComment
  });
});

// @desc    Like/Unlike comment
// @route   POST /api/community/comments/:id/like
// @access  Private
const toggleCommentLike = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if comment exists
  const comment = await prisma.comment.findUnique({
    where: { id }
  });

  if (!comment) {
    throw new NotFoundError('Comment not found');
  }

  // Check if already liked
  const existingLike = await prisma.like.findFirst({
    where: {
      userId,
      commentId: id
    }
  });

  if (existingLike) {
    // Unlike
    await prisma.like.delete({
      where: { id: existingLike.id }
    });

    // Decrement like count
    await prisma.comment.update({
      where: { id },
      data: { likes: { decrement: 1 } }
    });

    res.json({
      success: true,
      message: 'Comment unliked',
      data: { liked: false }
    });
  } else {
    // Like
    await prisma.like.create({
      data: {
        userId,
        commentId: id
      }
    });

    // Increment like count
    await prisma.comment.update({
      where: { id },
      data: { likes: { increment: 1 } }
    });

    res.json({
      success: true,
      message: 'Comment liked',
      data: { liked: true }
    });
  }
});

// @desc    Pin/Unpin post (Moderator only)
// @route   POST /api/community/posts/:id/pin
// @access  Private (Moderator)
const togglePostPin = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  // Check if user is moderator
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { isModerator: true }
  });

  if (!user?.isModerator) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Moderator privileges required.'
    });
  }

  // Check if post exists
  const post = await prisma.post.findUnique({
    where: { id }
  });

  if (!post) {
    throw new NotFoundError('Post not found');
  }

  const updatedPost = await prisma.post.update({
    where: { id },
    data: { isPinned: !post.isPinned }
  });

  res.json({
    success: true,
    message: `Post ${updatedPost.isPinned ? 'pinned' : 'unpinned'} successfully`,
    data: { isPinned: updatedPost.isPinned }
  });
});

// @desc    Create announcement (Moderator only)
// @route   POST /api/community/announcements
// @access  Private (Moderator)
const createAnnouncement = asyncHandler(async (req, res) => {
  const { content, images = [] } = req.body;
  const authorId = req.user.id;

  // Check if user is moderator
  const user = await prisma.user.findUnique({
    where: { id: authorId },
    select: { isModerator: true }
  });

  if (!user?.isModerator) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Moderator privileges required.'
    });
  }

  const post = await prisma.post.create({
    data: {
      content,
      images,
      category: 'Announcement',
      authorId,
      isAnnouncement: true,
      isPinned: true // Announcements are automatically pinned
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true,
          specialties: true
        }
      }
    }
  });

  const transformedPost = {
    id: post.id,
    author: post.author,
    content: post.content,
    images: post.images,
    category: post.category,
    timestamp: post.createdAt,
    likes: 0,
    comments: 0,
    liked: false,
    isPinned: post.isPinned,
    isAnnouncement: post.isAnnouncement,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt
  };

  res.status(201).json({
    success: true,
    message: 'Announcement created successfully',
    data: transformedPost
  });
});

// @desc    Report post
// @route   POST /api/community/posts/:id/report
// @access  Private
const reportPost = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { reason } = req.body;
  const userId = req.user.id;

  // Check if post exists
  const post = await prisma.post.findUnique({
    where: { id }
  });

  if (!post) {
    throw new NotFoundError('Post not found');
  }

  // Check if already reported by this user
  const existingReport = await prisma.postReport.findFirst({
    where: {
      postId: id,
      reporterId: userId
    }
  });

  if (existingReport) {
    return res.status(400).json({
      success: false,
      message: 'You have already reported this post'
    });
  }

  // Create report
  await prisma.postReport.create({
    data: {
      postId: id,
      reporterId: userId,
      reason: reason || 'Inappropriate content'
    }
  });

  res.json({
    success: true,
    message: 'Post reported successfully'
  });
});

module.exports = {
  getPosts,
  getPost,
  createPost,
  togglePostLike,
  addComment,
  toggleCommentLike,
  togglePostPin,
  createAnnouncement,
  reportPost
};
