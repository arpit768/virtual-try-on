'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const Uploader = ({ setAvatarUrl }: { setAvatarUrl: (url: string) => void }) => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // Free memory when component is unmounted or file changes
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
      setError(null);
      setStatus('file-selected');
    }
  };

  const pollForAvatar = async (avatarId: string) => {
    setStatus('polling');
    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`https://api.readyplayer.me/v2/avatars/${avatarId}`, {
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_READY_PLAYER_ME_API_KEY}`,
          },
        });
        if (!response.ok) {
          // Stop polling if the avatar ID is invalid or another error occurs
          throw new Error('Failed to poll for avatar status.');
        }
        const data = await response.json();
        if (data.data.status === 'ready') {
          clearInterval(pollInterval);
          // Standard RPM GLB URL format
          const glbUrl = `https://models.readyplayer.me/${avatarId}.glb`;
          setAvatarUrl(glbUrl);
          setStatus('completed');
        }
      } catch (err) {
        clearInterval(pollInterval);
        setError(err instanceof Error ? err.message : 'An unknown error occurred during polling.');
        setStatus('error');
      }
    }, 2000);
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setStatus('uploading');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/create-avatar', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        const message = errorData.error || 'Failed to create avatar.';
        throw new Error(message);
      }

      const result = await response.json();
      await pollForAvatar(result.data.id);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full max-w-md px-4">
      <div className="bg-zinc-800/50 backdrop-blur-md border border-zinc-700 rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold text-white font-heading mb-2">Create Your Avatar</h2>
        <p className="text-zinc-400 mb-6">Upload a clear, front-facing photo of yourself.</p>
        
        {status === 'uploading' || status === 'polling' ? (
          <div className="text-zinc-300">Creating your avatar, please wait... This may take a minute.</div>
        ) : (
          <>
            <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg" />
            <label htmlFor="file-upload" className={`cursor-pointer bg-indigo-600 text-white font-bold py-3 px-6 rounded-full hover:bg-indigo-500 transition-all ${status !== 'idle' ? 'hidden' : 'inline-block'}`}>
              Select Photo
            </label>

            {status === 'file-selected' && file && previewUrl && (
              <div className="mt-6 flex flex-col items-center">
                <div className="relative w-32 h-32 rounded-xl overflow-hidden border-2 border-indigo-500 mb-4">
                  <Image 
                    src={previewUrl} 
                    alt="Preview" 
                    fill 
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <p className="text-zinc-300 mb-4 text-sm">Ready to create from: {file.name}</p>
                <div className="flex space-x-3">
                  <label htmlFor="file-upload" className="cursor-pointer bg-zinc-700 text-white font-bold py-2 px-4 rounded-full hover:bg-zinc-600 transition-all text-sm">
                    Change Photo
                  </label>
                  <button onClick={handleUpload} className="bg-green-600 text-white font-bold py-2 px-6 rounded-full hover:bg-green-500 transition-all text-sm">
                    Generate Avatar
                  </button>
                </div>
              </div>
            )}
            {status === 'error' && <p className="text-red-400 mt-4">{error}</p>}
          </>
        )}
      </div>
    </div>
  );
};

export default Uploader;
