import { ImagePlus, Loader2, Star, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { removeUploadedImage, shrinkImage, uploadImage } from './api';
import { useAdminI18n } from './i18n';

const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/**
 * Uploads several photos at once to Cloudinary (through the API).
 * `images` is the list of saved links; the first one is the main image.
 * `onUploaded(url)` lets the form remember links uploaded in this session.
 */
export function ImageUploader({ images, onChange, max = 8, onNotice, onUploaded, onRemoved }) {
  const { t, errorText } = useAdminI18n();
  const inputRef = useRef(null);
  const [progress, setProgress] = useState(null);

  const room = max - images.length;

  const handleFiles = async (fileList) => {
    const picked = Array.from(fileList);
    if (picked.length === 0) return;

    const valid = [];
    picked.forEach((file) => {
      if (OK_TYPES.includes(file.type)) valid.push(file);
      else onNotice(t('img.notImage', { name: file.name }));
    });

    const files = valid.slice(0, Math.max(0, room));
    if (valid.length > files.length) onNotice(t('img.max', { max }));
    if (files.length === 0) return;

    let done = 0;
    const uploaded = [];
    setProgress({ done: 0, total: files.length });

    const queue = [...files];
    const worker = async () => {
      while (queue.length > 0) {
        const file = queue.shift();
        try {
          const smaller = await shrinkImage(file);
          const url = await uploadImage(smaller);
          uploaded.push(url);
          onUploaded?.(url);
        } catch (error) {
          onNotice(`${t('img.failed', { name: file.name })} — ${errorText(error)}`);
        }
        done += 1;
        setProgress({ done, total: files.length });
      }
    };
    await Promise.all([worker(), worker()]);

    setProgress(null);
    if (uploaded.length > 0) onChange([...images, ...uploaded]);
    if (inputRef.current) inputRef.current.value = '';
  };

  const makeMain = (index) => {
    const next = [images[index], ...images.filter((_, i) => i !== index)];
    onChange(next);
  };

  const remove = (index) => {
    const url = images[index];
    onChange(images.filter((_, i) => i !== index));
    onRemoved?.(url);
  };

  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((url, index) => (
            <li key={url} className="relative rounded-xl overflow-hidden border border-[#1A1816]/15 bg-[#F3EFE8]">
              <img src={url} alt="" loading="lazy" className="w-full aspect-square object-cover" />
              {index === 0 && max > 1 && (
                <span className="absolute top-2 start-2 px-2 py-0.5 rounded-full bg-[#C5A059] text-[#171513] text-[11px] font-extrabold">
                  {t('img.main')}
                </span>
              )}
              <div className="absolute bottom-0 inset-x-0 flex bg-[#171513]/80">
                {index !== 0 && max > 1 && (
                  <button
                    type="button"
                    onClick={() => makeMain(index)}
                    className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 text-[11px] font-bold text-[#EAD8B3] cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5" />
                    {t('img.makeMain')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(index)}
                  aria-label={t('img.remove')}
                  className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1 text-[11px] font-bold text-white cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {t('img.remove')}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {room > 0 && (
        <label
          className={`flex flex-col items-center justify-center gap-2 min-h-[120px] rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
            progress ? 'border-[#C5A059] bg-[#FBF7EE]' : 'border-[#0F5C4E]/40 hover:border-[#0F5C4E] hover:bg-[#F6FBF9] cursor-pointer'
          }`}
        >
          {progress ? (
            <>
              <Loader2 className="w-7 h-7 animate-spin text-[#0F5C4E]" />
              <span className="text-sm font-bold">{t('img.uploading', progress)}</span>
            </>
          ) : (
            <>
              <ImagePlus className="w-7 h-7 text-[#0F5C4E]" />
              <span className="text-sm font-extrabold">{t('img.add')}</span>
              <span className="text-xs text-[#6B645C]">{t('img.drop')}</span>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple={max > 1}
            disabled={Boolean(progress)}
            onChange={(event) => handleFiles(event.target.files)}
            className="sr-only"
          />
        </label>
      )}
    </div>
  );
}

// Remembers photos uploaded while a form is open. If the form is closed without
// saving, those photos are deleted from Cloudinary so no storage is wasted.
export function useUploadSession() {
  const uploaded = useRef(new Set());
  const saved = useRef(false);

  useEffect(
    () => () => {
      if (!saved.current) uploaded.current.forEach((url) => removeUploadedImage(url));
    },
    []
  );

  return {
    onUploaded: (url) => uploaded.current.add(url),
    onRemoved: (url) => {
      if (uploaded.current.has(url)) {
        uploaded.current.delete(url);
        removeUploadedImage(url);
      }
    },
    markSaved: () => {
      saved.current = true;
    },
  };
}
