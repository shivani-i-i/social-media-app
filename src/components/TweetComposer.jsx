import { useEffect, useMemo, useRef, useState } from 'react';
import Avatar from './Avatar';
import { CloseIcon, ImageIcon, PlusIcon, SmileIcon } from './icons';

const MAX_LENGTH = 280;
const emojiSet = ['😊', '🚀', '💡', '✨', '🔥', '💙', '🎯', '🧠'];

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Unable to read selected image'));
    reader.readAsDataURL(file);
  });
}

function TweetComposer({ profile, onCreate }) {
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [emojiMenuOpen, setEmojiMenuOpen] = useState(false);
  const fileInputRef = useRef(null);
  const draftKey = profile ? `pulsex-draft-${profile.handle}` : 'pulsex-draft-default';

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const savedDraft = window.localStorage.getItem(draftKey);
    if (savedDraft) {
      setContent(savedDraft);
    }
  }, [draftKey]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (content.trim()) {
      window.localStorage.setItem(draftKey, content);
    } else {
      window.localStorage.removeItem(draftKey);
    }
  }, [content, draftKey]);

  const remainingCharacters = useMemo(() => MAX_LENGTH - content.length, [content.length]);
  const isPostDisabled = content.trim().length === 0 || content.length > MAX_LENGTH;

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const dataUrl = await readFileAsDataUrl(file);
    setImageUrl(dataUrl);
    event.target.value = '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPostDisabled) {
      return;
    }

    onCreate({ content: content.trim(), imageUrl });
    setContent('');
    setImageUrl('');
    setEmojiMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(draftKey);
    }
  };

  const handleKeyDown = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  const handleEmojiInsert = (emoji) => {
    setContent((currentContent) => `${currentContent}${emoji}`);
    setEmojiMenuOpen(false);
  };

  return (
    <section className="card-surface p-5">
      <div className="flex items-start gap-4">
        <Avatar initials={profile?.avatarInitials || 'PX'} name={profile?.name || 'PulseX'} size="h-14 w-14" />

        <form className="min-w-0 flex-1" onSubmit={handleSubmit}>
          <label htmlFor="tweet-composer" className="sr-only">
            Compose a post
          </label>

          <textarea
            id="tweet-composer"
            value={content}
            onChange={(event) => setContent(event.target.value.slice(0, MAX_LENGTH + 1))}
            onKeyDown={handleKeyDown}
            placeholder="What is happening?"
            rows={4}
            aria-describedby="tweet-composer-help"
            className="w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          />

          <div id="tweet-composer-help" className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Press Ctrl + Enter to post faster</span>
            {content.trim() ? (
              <button type="button" onClick={() => setContent('')} className="inline-flex items-center gap-1 font-semibold text-slate-500 transition hover:text-slate-900 dark:hover:text-white">
                <CloseIcon className="h-3.5 w-3.5" />
                Clear draft
              </button>
            ) : null}
          </div>

          {imageUrl ? (
            <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
              <img src={imageUrl} alt="Selected upload preview" className="h-56 w-full object-cover" />
              <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Image attached</span>
                <button type="button" onClick={() => setImageUrl('')} className="font-semibold text-brand-500 hover:text-brand-600">
                  Remove
                </button>
              </div>
            </div>
          ) : null}

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setEmojiMenuOpen((currentState) => !currentState)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <SmileIcon className="h-4 w-4" />
                  Emoji
                </button>

                {emojiMenuOpen ? (
                  <div className="absolute left-0 top-12 z-20 grid w-48 grid-cols-4 gap-2 rounded-3xl border border-slate-200 bg-white p-3 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                    {emojiSet.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => handleEmojiInsert(emoji)}
                        className="rounded-2xl px-2 py-2 text-lg transition hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <ImageIcon className="h-4 w-4" />
                Image
              </button>

              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </div>

            <div className="flex items-center gap-3">
              <p className={`text-sm font-medium ${remainingCharacters < 20 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {remainingCharacters}
              </p>
              <button
                type="submit"
                disabled={isPostDisabled}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                <PlusIcon className="h-4 w-4" />
                Post
              </button>
            </div>
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden="true">
            <div
              className={`h-full rounded-full transition-all ${content.length > MAX_LENGTH ? 'bg-rose-500' : content.length > 220 ? 'bg-amber-500' : 'bg-brand-500'}`}
              style={{ width: `${Math.min((content.length / MAX_LENGTH) * 100, 100)}%` }}
            />
          </div>
        </form>
      </div>
    </section>
  );
}

export default TweetComposer;