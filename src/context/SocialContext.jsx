import { createContext, useCallback, useContext, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { createTweet as createTweetRequest, deleteTweet as deleteTweetRequest, getProfile, getTweetsPage, patchTweet } from '../services/api';
import { fallbackProfile, fallbackTweets } from '../data/mockData';

const SocialContext = createContext(null);
const TWEETS_PER_PAGE = 5;

function sortTweetsByTime(tweets) {
  return [...tweets].sort((leftTweet, rightTweet) => new Date(rightTweet.createdAt) - new Date(leftTweet.createdAt));
}

function mapOwnTweet(profileId, tweet) {
  return {
    ...tweet,
    isOwn: tweet.authorId === profileId,
  };
}

export function SocialProvider({ children }) {
  const [tweets, setTweets] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [usingFallbackData, setUsingFallbackData] = useState(false);
  const [deletedTweet, setDeletedTweet] = useState(null);
  const deleteUndoTimeoutRef = useRef(null);

  useEffect(() => {
    if (!deletedTweet) {
      return undefined;
    }

    if (deleteUndoTimeoutRef.current) {
      window.clearTimeout(deleteUndoTimeoutRef.current);
    }

    deleteUndoTimeoutRef.current = window.setTimeout(() => {
      setDeletedTweet(null);
    }, 5000);

    return () => {
      if (deleteUndoTimeoutRef.current) {
        window.clearTimeout(deleteUndoTimeoutRef.current);
      }
    };
  }, [deletedTweet]);

  const loadFeed = useCallback(async () => {
    setLoading(true);
    setLoadingMore(false);
    setError('');
    setCurrentPage(1);
    setHasMore(true);

    try {
      const [profileResponse, tweetsResponse] = await Promise.all([getProfile(), getTweetsPage(1, TWEETS_PER_PAGE)]);
      const nextProfile = profileResponse || fallbackProfile;
      const normalizedTweets = sortTweetsByTime((tweetsResponse.tweets || []).map((tweet) => mapOwnTweet(nextProfile.id, tweet)));

      setProfile(nextProfile);
      setTweets(normalizedTweets);
      setUsingFallbackData(false);
      setHasMore(normalizedTweets.length < tweetsResponse.total);
    } catch (requestError) {
      setProfile(fallbackProfile);
      setTweets(sortTweetsByTime(fallbackTweets.slice(0, TWEETS_PER_PAGE)));
      setCurrentPage(1);
      setHasMore(fallbackTweets.length > TWEETS_PER_PAGE);
      setUsingFallbackData(true);
      setError('Mock API is unavailable, so the app is using seeded fallback data. Retry after starting JSON Server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed();
  }, [loadFeed]);

  const retry = useCallback(() => {
    void loadFeed();
  }, [loadFeed]);

  const loadMoreTweets = useCallback(async () => {
    if (!profile || loading || loadingMore || !hasMore) {
      return;
    }

    setLoadingMore(true);
    setError('');

    try {
      const nextPage = currentPage + 1;

      if (usingFallbackData) {
        const startIndex = currentPage * TWEETS_PER_PAGE;
        const fallbackSlice = fallbackTweets.slice(startIndex, startIndex + TWEETS_PER_PAGE);
        const normalizedFallbackTweets = sortTweetsByTime(fallbackSlice.map((tweet) => mapOwnTweet(profile.id, tweet)));

        setTweets((currentTweets) => sortTweetsByTime([...currentTweets, ...normalizedFallbackTweets]));
        setCurrentPage(nextPage);
        setHasMore(startIndex + TWEETS_PER_PAGE < fallbackTweets.length);
        return;
      }

      const { tweets: nextTweets, total } = await getTweetsPage(nextPage, TWEETS_PER_PAGE);
      const normalizedTweets = sortTweetsByTime(nextTweets.map((tweet) => mapOwnTweet(profile.id, tweet)));

      setTweets((currentTweets) => {
        const existingIds = new Set(currentTweets.map((tweet) => tweet.id));
        const mergedTweets = [...currentTweets];

        for (const tweet of normalizedTweets) {
          if (!existingIds.has(tweet.id)) {
            mergedTweets.push(tweet);
          }
        }

        return sortTweetsByTime(mergedTweets);
      });

      setCurrentPage(nextPage);
      setHasMore(nextPage * TWEETS_PER_PAGE < total);
    } catch (requestError) {
      setError('Additional tweets could not be loaded from the mock API.');
    } finally {
      setLoadingMore(false);
    }
  }, [currentPage, hasMore, loading, loadingMore, profile, usingFallbackData]);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  const clearDeletedTweet = useCallback(() => {
    setDeletedTweet(null);
    if (deleteUndoTimeoutRef.current) {
      window.clearTimeout(deleteUndoTimeoutRef.current);
      deleteUndoTimeoutRef.current = null;
    }
  }, []);

  const createTweet = useCallback(
    async ({ content, imageUrl }) => {
      if (!profile) {
        return;
      }

      const timestamp = new Date().toISOString();
      const optimisticTweet = {
        id: `temp-${timestamp}`,
        authorId: profile.id,
        username: profile.name,
        handle: profile.handle,
        avatarInitials: profile.avatarInitials,
        content,
        imageUrl: imageUrl || null,
        likes: 0,
        likedByMe: false,
        comments: 0,
        shares: 0,
        createdAt: timestamp,
        isOwn: true,
      };

      setTweets((currentTweets) => sortTweetsByTime([optimisticTweet, ...currentTweets]));

      try {
        const savedTweet = await createTweetRequest({
          authorId: profile.id,
          username: profile.name,
          handle: profile.handle,
          avatarInitials: profile.avatarInitials,
          content,
          imageUrl: imageUrl || null,
          likes: 0,
          likedByMe: false,
          comments: 0,
          shares: 0,
          createdAt: timestamp,
          isOwn: true,
        });

        setTweets((currentTweets) =>
          sortTweetsByTime(
            currentTweets.map((tweet) => (tweet.id === optimisticTweet.id ? mapOwnTweet(profile.id, savedTweet) : tweet)),
          ),
        );
      } catch (requestError) {
        setError('The tweet was added locally, but the mock API could not be reached for sync.');
      }
    },
    [profile],
  );

  const editTweet = useCallback(async (tweetId, updates) => {
    let previousTweet = null;

    setTweets((currentTweets) =>
      currentTweets.map((tweet) => {
        if (tweet.id !== tweetId) {
          return tweet;
        }

        previousTweet = tweet;
        return {
          ...tweet,
          ...updates,
        };
      }),
    );

    try {
      await patchTweet(tweetId, updates);
    } catch (requestError) {
      if (previousTweet) {
        setTweets((currentTweets) => currentTweets.map((tweet) => (tweet.id === tweetId ? previousTweet : tweet)));
      }

      setError('Tweet edits could not be saved to the mock API, so the previous version was restored.');
    }
  }, []);

  const toggleLike = useCallback(async (tweetId) => {
    let previousTweet = null;

    setTweets((currentTweets) =>
      currentTweets.map((tweet) => {
        if (tweet.id !== tweetId) {
          return tweet;
        }

        previousTweet = tweet;
        const likedByMe = !tweet.likedByMe;
        return {
          ...tweet,
          likedByMe,
          likes: likedByMe ? tweet.likes + 1 : Math.max(tweet.likes - 1, 0),
        };
      }),
    );

    try {
      const targetTweet = previousTweet;
      if (!targetTweet) {
        return;
      }

      const likedByMe = !targetTweet.likedByMe;
      await patchTweet(tweetId, {
        likedByMe,
        likes: likedByMe ? targetTweet.likes + 1 : Math.max(targetTweet.likes - 1, 0),
      });
    } catch (requestError) {
      if (previousTweet) {
        setTweets((currentTweets) => currentTweets.map((tweet) => (tweet.id === tweetId ? previousTweet : tweet)));
      }

      setError('Like changes could not be saved to the mock API, so the previous state was restored.');
    }
  }, []);

  const deleteTweet = useCallback(async (tweetId) => {
    let removedTweet = null;

    setTweets((currentTweets) => {
      const nextTweets = [];
      for (const tweet of currentTweets) {
        if (tweet.id === tweetId) {
          removedTweet = tweet;
          continue;
        }

        nextTweets.push(tweet);
      }

      return nextTweets;
    });

    try {
      await deleteTweetRequest(tweetId);
      if (removedTweet) {
        setDeletedTweet(removedTweet);
      }
    } catch (requestError) {
      if (removedTweet) {
        setTweets((currentTweets) => sortTweetsByTime([removedTweet, ...currentTweets]));
      }

      setError('Tweet deletion failed to sync with the mock API, so the item was restored.');
    }
  }, []);

  const undoDelete = useCallback(async () => {
    if (!deletedTweet || !profile) {
      return;
    }

    const tweetToRestore = deletedTweet;
    clearDeletedTweet();

    if (usingFallbackData) {
      setTweets((currentTweets) => sortTweetsByTime([tweetToRestore, ...currentTweets]));
      return;
    }

    try {
      const restoredTweet = await createTweetRequest({
        authorId: tweetToRestore.authorId,
        username: tweetToRestore.username,
        handle: tweetToRestore.handle,
        avatarInitials: tweetToRestore.avatarInitials,
        content: tweetToRestore.content,
        imageUrl: tweetToRestore.imageUrl,
        likes: tweetToRestore.likes,
        likedByMe: tweetToRestore.likedByMe,
        comments: tweetToRestore.comments,
        shares: tweetToRestore.shares,
        createdAt: tweetToRestore.createdAt,
        isOwn: true,
      });

      setTweets((currentTweets) => sortTweetsByTime([mapOwnTweet(profile.id, restoredTweet), ...currentTweets]));
    } catch (requestError) {
      setTweets((currentTweets) => sortTweetsByTime([tweetToRestore, ...currentTweets]));
      setError('Undo restore could not be synced with the mock API, so it was applied locally only.');
    }
  }, [clearDeletedTweet, deletedTweet, profile, usingFallbackData]);

  const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());

  const filteredTweets = useMemo(() => {
    if (!deferredQuery) {
      return tweets;
    }

    return tweets.filter((tweet) => {
      const searchableText = `${tweet.username} ${tweet.handle} ${tweet.content}`.toLowerCase();
      return searchableText.includes(deferredQuery);
    });
  }, [deferredQuery, tweets]);

  const ownTweets = useMemo(() => {
    if (!profile) {
      return [];
    }

    return filteredTweets.filter((tweet) => tweet.authorId === profile.id || tweet.isOwn);
  }, [filteredTweets, profile]);

  const value = useMemo(
    () => ({
      profile,
      tweets: filteredTweets,
      ownTweets,
      loading,
      loadingMore,
      hasMore,
      usingFallbackData,
      deletedTweet,
      error,
      retry,
      clearError,
      loadMoreTweets,
      clearDeletedTweet,
      undoDelete,
      searchQuery,
      setSearchQuery,
      createTweet,
      editTweet,
      toggleLike,
      deleteTweet,
    }),
    [clearDeletedTweet, clearError, createTweet, deleteTweet, deletedTweet, editTweet, error, filteredTweets, hasMore, loadMoreTweets, loading, loadingMore, ownTweets, profile, retry, searchQuery, toggleLike, undoDelete, usingFallbackData],
  );

  return <SocialContext.Provider value={value}>{children}</SocialContext.Provider>;
}

export function useSocial() {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial must be used within SocialProvider');
  }

  return context;
}